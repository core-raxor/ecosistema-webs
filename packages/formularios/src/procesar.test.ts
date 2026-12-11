import { createHmac } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { CuerpoFormulario } from "./contrato";
import { crearManejadorFormulario } from "./manejador";
import { procesarEnvio, reenviarPendientes } from "./procesar";
import type { Aviso, Cola, ConfigWeb, Dependencias, EnvioGuardado } from "./tipos";

const AHORA = Date.UTC(2026, 11, 11, 15, 0, 0);

function colaEnMemoria(): Cola & { datos: Map<string, EnvioGuardado> } {
  const datos = new Map<string, EnvioGuardado>();
  return {
    datos,
    async guardar(e) {
      datos.set(e.entrega, { ...e });
    },
    async marcarEntregado(entrega) {
      const e = datos.get(entrega);
      if (e) datos.set(entrega, { ...e, estado: "entregado", intentos: e.intentos + 1 });
    },
    async registrarFallo(entrega, error) {
      const e = datos.get(entrega);
      if (e) datos.set(entrega, { ...e, intentos: e.intentos + 1, ultimoError: error });
    },
    async pendientes() {
      return [...datos.values()].filter((e) => e.estado === "pendiente");
    },
  };
}

function preparar(opciones: { urlNucleo?: string; respuestaNucleo?: number } = {}) {
  const cola = colaEnMemoria();
  const avisos: Parameters<Aviso["enviar"]>[0][] = [];
  const fetch = vi.fn(async () => new Response("{}", { status: opciones.respuestaNucleo ?? 202 }));
  let n = 0;
  const deps: Dependencias = {
    cola,
    aviso: {
      async enviar(m) {
        avisos.push(m);
      },
    },
    limitador: undefined,
    fetch: fetch as unknown as typeof globalThis.fetch,
    ahora: () => AHORA,
    nuevaEntrega: (web) => `${web}-20261211-prueba${String(++n).padStart(2, "0")}`,
    registrar: () => {},
  };
  const config: ConfigWeb = {
    web: "vaxen",
    nombreVisible: "Vaxen",
    formularios: ["producto", "cotizacion", "contacto"],
    opcionesOferta: { productos: ["chatbot-web"], servicios: ["integracion-a-medida"] },
    secreto: "secreto-vaxen",
    urlNucleo: opciones.urlNucleo,
  };
  return { cola, avisos, fetch, deps, config };
}

const base = {
  nombre: "Ana Pérez",
  whatsapp: "+593 99 123 4567",
  correo: "ana@ejemplo.com",
  pais: "Ecuador",
  contacto_preferido: "whatsapp",
};

const contacto = (campos: Record<string, string> = {}) => ({
  formulario: "contacto",
  campos: { ...base, mensaje: "Quiero información", ...campos },
  consentimiento: true,
});

describe("procesarEnvio sin núcleo (estado actual)", () => {
  it("guarda en la cola, avisa por correo y responde aceptado", async () => {
    const { cola, avisos, fetch, deps, config } = preparar();
    const r = await procesarEnvio(contacto(), "1.1.1.1", config, deps);

    expect(r).toEqual({ tipo: "aceptado", solicitud: "vaxen-20261211-prueba01" });
    expect(fetch).not.toHaveBeenCalled();

    const guardado = cola.datos.get("vaxen-20261211-prueba01");
    expect(guardado?.estado).toBe("pendiente");
    const cuerpo = CuerpoFormulario.parse(JSON.parse(guardado?.cuerpo ?? ""));
    expect(cuerpo).toEqual({
      web: "vaxen",
      formulario: "contacto",
      enviado: "2026-12-11T15:00:00.000Z",
      campos: { ...base, mensaje: "Quiero información" },
      consentimiento: true,
    });

    expect(avisos).toHaveLength(1);
    expect(avisos[0]?.asunto).toBe("[Vaxen · contacto] Ana Pérez");
    expect(avisos[0]?.responderA).toBe("ana@ejemplo.com");
    expect(avisos[0]?.texto).toContain("Solicitud: vaxen-20261211-prueba01");
  });

  it("acepta si la cola falla pero el aviso llega", async () => {
    const { deps, config } = preparar();
    deps.cola = { ...colaEnMemoria(), guardar: () => Promise.reject(new Error("caída")) };
    const r = await procesarEnvio(contacto(), "ip", config, deps);
    expect(r.tipo).toBe("aceptado");
  });

  it("responde fallo y deja el envío en el registro si nada lo respalda", async () => {
    const { deps, config } = preparar();
    const registros: unknown[] = [];
    deps.cola = undefined;
    deps.aviso = undefined;
    deps.registrar = (_n, m, d) => registros.push([m, d]);
    const r = await procesarEnvio(contacto(), "ip", config, deps);
    expect(r.tipo).toBe("fallo");
    expect(JSON.stringify(registros)).toContain("Ana Pérez");
  });
});

describe("procesarEnvio con núcleo", () => {
  it("envía al núcleo con las tres cabeceras y una firma que el núcleo acepta", async () => {
    const { cola, fetch, deps, config } = preparar({ urlNucleo: "https://nucleo.ejemplo/" });
    await procesarEnvio(contacto(), "ip", config, deps);

    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
    expect(url).toBe("https://nucleo.ejemplo/webhooks/formulario-vaxen");
    const h = init.headers as Record<string, string>;
    expect(h["X-Jarvis-Hora"]).toBe(String(AHORA / 1000));
    expect(h["X-Jarvis-Entrega"]).toBe("vaxen-20261211-prueba01");
    const esperada =
      "sha256=" +
      createHmac("sha256", "secreto-vaxen")
        .update(`${h["X-Jarvis-Hora"]}.${h["X-Jarvis-Entrega"]}.`)
        .update(init.body as string)
        .digest("hex");
    expect(h["X-Jarvis-Firma"]).toBe(esperada);
    expect(cola.datos.get("vaxen-20261211-prueba01")?.estado).toBe("entregado");
  });

  it("si el núcleo falla, queda pendiente y el reintento usa la MISMA entrega con hora nueva", async () => {
    const { cola, deps, config } = preparar({
      urlNucleo: "https://nucleo.ejemplo",
      respuestaNucleo: 503,
    });
    const r = await procesarEnvio(contacto(), "ip", config, deps);
    expect(r.tipo).toBe("aceptado");
    expect(cola.datos.get("vaxen-20261211-prueba01")?.ultimoError).toBe("HTTP 503");

    const fetch2 = vi.fn(async () => new Response("{}", { status: 202 }));
    const despues = AHORA + 60 * 60 * 1000;
    const cuenta = await reenviarPendientes({
      cola,
      urlNucleo: "https://nucleo.ejemplo",
      secretoDe: () => "secreto-vaxen",
      ahora: () => despues,
      fetch: fetch2 as unknown as typeof fetch,
    });
    expect(cuenta).toEqual({ entregados: 1, fallidos: 0, sinSecreto: 0 });
    const h = (fetch2.mock.calls[0] as unknown as [string, RequestInit])[1].headers as Record<
      string,
      string
    >;
    expect(h["X-Jarvis-Entrega"]).toBe("vaxen-20261211-prueba01");
    expect(h["X-Jarvis-Hora"]).toBe(String(despues / 1000));
    expect(cola.datos.get("vaxen-20261211-prueba01")?.estado).toBe("entregado");
  });

  it("no envía al núcleo si falta el secreto", async () => {
    const { fetch, deps, config } = preparar({ urlNucleo: "https://nucleo.ejemplo" });
    await procesarEnvio(contacto(), "ip", { ...config, secreto: undefined }, deps);
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("validación y antispam", () => {
  it("exige el consentimiento", async () => {
    const { deps, config } = preparar();
    const r = await procesarEnvio({ ...contacto(), consentimiento: false }, "ip", config, deps);
    expect(r.tipo).toBe("invalido");
  });

  it("marca los campos obligatorios vacíos y los formatos inválidos", async () => {
    const { deps, config } = preparar();
    const r = await procesarEnvio(
      contacto({ nombre: "  ", correo: "no-es-correo", whatsapp: "abc" }),
      "ip",
      config,
      deps,
    );
    expect(r.tipo).toBe("invalido");
    if (r.tipo !== "invalido") return;
    expect(Object.keys(r.errores).sort()).toEqual(["correo", "nombre", "whatsapp"]);
  });

  it("rechaza campos que no están en la definición", async () => {
    const { deps, config } = preparar();
    const r = await procesarEnvio(contacto({ campo_raro: "x" }), "ip", config, deps);
    expect(r.tipo).toBe("invalido");
  });

  it("rechaza formularios que la web no tiene (mentoria en Vaxen)", async () => {
    const { deps, config } = preparar();
    const r = await procesarEnvio({ ...contacto(), formulario: "mentoria" }, "ip", config, deps);
    expect(r).toEqual({
      tipo: "invalido",
      errores: { formulario: "Este formulario no existe en esta web." },
    });
  });

  it("solo acepta productos que existen en la web", async () => {
    const { deps, config } = preparar();
    const envio = (producto: string) => ({
      formulario: "producto",
      campos: { ...base, producto, objetivo: "Vender más" },
      consentimiento: true,
    });
    expect((await procesarEnvio(envio("chatbot-web"), "ip", config, deps)).tipo).toBe("aceptado");
    expect((await procesarEnvio(envio("inventado"), "ip", config, deps)).tipo).toBe("invalido");
  });

  it("los opcionales vacíos no se envían al núcleo", async () => {
    const { cola, deps, config } = preparar();
    await procesarEnvio(
      {
        formulario: "cotizacion",
        campos: {
          ...base,
          servicio: "integracion-a-medida",
          descripcion: "Algo",
          empresa: "",
          plazo: "",
        },
        consentimiento: true,
      },
      "ip",
      config,
      deps,
    );
    const cuerpo = JSON.parse([...cola.datos.values()][0]?.cuerpo ?? "{}");
    expect(cuerpo.campos).not.toHaveProperty("empresa");
    expect(cuerpo.campos).not.toHaveProperty("plazo");
  });

  it("el campo trampa responde éxito sin guardar ni avisar", async () => {
    const { cola, avisos, deps, config } = preparar();
    const r = await procesarEnvio({ ...contacto(), sitio_web: "http://spam" }, "ip", config, deps);
    expect(r.tipo).toBe("aceptado");
    expect(cola.datos.size).toBe(0);
    expect(avisos).toHaveLength(0);
  });

  it("respeta el límite por persona", async () => {
    const { deps, config } = preparar();
    deps.limitador = { permitir: async () => false };
    expect((await procesarEnvio(contacto(), "ip", config, deps)).tipo).toBe("limite");
  });
});

describe("manejador HTTP", () => {
  const peticion = (cuerpo: unknown, cabeceras: Record<string, string> = {}) =>
    new Request("https://vaxen.co/api/formulario", {
      method: "POST",
      headers: { "content-type": "application/json", ...cabeceras },
      body: typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo),
    });

  it("responde 200 con el número de solicitud", async () => {
    const { deps, config } = preparar();
    const res = await crearManejadorFormulario(config, deps)(peticion(contacto()));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, solicitud: "vaxen-20261211-prueba01" });
  });

  it("responde 400 con errores por campo, 400 a JSON roto y 403 a otro origen", async () => {
    const { deps, config } = preparar();
    const manejador = crearManejadorFormulario(
      { ...config, origenesPermitidos: ["https://vaxen.co"] },
      deps,
    );
    expect((await manejador(peticion(contacto({ correo: "x" })))).status).toBe(400);
    expect((await manejador(peticion("{roto"))).status).toBe(400);
    expect((await manejador(peticion(contacto(), { origin: "https://otro.com" }))).status).toBe(
      403,
    );
  });
});
