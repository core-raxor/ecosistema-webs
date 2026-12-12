import { CAMPO_TRAMPA, DEFINICIONES } from "@ecosistema/contenido";
import { CuerpoFormulario } from "./contrato";
import { entregarAlNucleo } from "./entregar";
import type { ConfigWeb, Dependencias, EnvioGuardado, Resultado } from "./tipos";
import { EntradaNavegador, erroresPorCampo, esquemaDeCampos } from "./validar";

/**
 * Procesa un envío del navegador:
 *
 *  1. valida la entrada y los campos según la definición del formulario
 *  2. antispam: campo trampa y límite por persona
 *  3. arma el cuerpo del contrato del núcleo y le asigna una entrega única
 *  4. lo guarda en la cola de respaldo
 *  5. si hay núcleo configurado, se lo entrega firmado
 *  6. avisa a Fernando por correo
 *
 * Responde "aceptado" si el envío quedó a salvo en al menos un lugar (cola, núcleo o correo).
 * Si los tres fallan, responde "fallo" para que la persona lo intente de nuevo o use WhatsApp,
 * y deja el envío completo en el registro del servidor como último recurso.
 */
export async function procesarEnvio(
  entrada: unknown,
  claveLimite: string,
  config: ConfigWeb,
  deps: Dependencias,
): Promise<Resultado> {
  // 1. Forma general de la entrada.
  const general = EntradaNavegador.safeParse(entrada);
  if (!general.success) return { tipo: "invalido", errores: erroresPorCampo(general.error) };
  const { formulario, campos: crudos } = general.data;

  // 2a. Campo trampa: un bot lo llena. Se responde como si todo fuera bien y no se guarda nada.
  if (general.data[CAMPO_TRAMPA]?.trim()) {
    deps.registrar("info", "formulario descartado por campo trampa", { web: config.web });
    return { tipo: "aceptado", solicitud: deps.nuevaEntrega(config.web, deps.ahora()) };
  }

  if (!config.formularios.includes(formulario)) {
    return { tipo: "invalido", errores: { formulario: "Este formulario no existe en esta web." } };
  }

  // 2b. Límite de envíos por persona.
  if (deps.limitador && !(await deps.limitador.permitir(`${config.web}:${claveLimite}`))) {
    return { tipo: "limite" };
  }

  // 1b. Campos según la definición.
  const definicion = DEFINICIONES[formulario];
  const validados = esquemaDeCampos(definicion, config.opcionesOferta).safeParse(crudos);
  if (!validados.success) return { tipo: "invalido", errores: erroresPorCampo(validados.error) };

  const campos: Record<string, string> = {};
  for (const [clave, valor] of Object.entries(validados.data)) {
    if (typeof valor === "string" && valor !== "") campos[clave] = valor;
  }

  // 3. Cuerpo del contrato (se vuelve a validar con el esquema del núcleo).
  const ahora = deps.ahora();
  const cuerpo = CuerpoFormulario.parse({
    web: config.web,
    formulario,
    enviado: new Date(ahora).toISOString(),
    campos,
    consentimiento: true,
  });
  const envio: EnvioGuardado = {
    entrega: deps.nuevaEntrega(config.web, ahora),
    web: config.web,
    formulario,
    cuerpo: JSON.stringify(cuerpo),
    recibido: new Date(ahora).toISOString(),
    estado: "pendiente",
    intentos: 0,
  };

  let aSalvo = false;

  // 4. Cola de respaldo.
  if (deps.cola) {
    try {
      await deps.cola.guardar(envio);
      aSalvo = true;
    } catch (e) {
      deps.registrar("error", "no se pudo guardar el envío en la cola", {
        entrega: envio.entrega,
        error: String(e),
      });
    }
  }

  // 5. Núcleo (solo si está configurado).
  if (config.urlNucleo && config.secreto) {
    const r = await entregarAlNucleo({
      urlNucleo: config.urlNucleo,
      secreto: config.secreto,
      envio,
      ahora: deps.ahora,
      fetch: deps.fetch,
    });
    if (r.ok) {
      aSalvo = true;
      await deps.cola?.marcarEntregado(envio.entrega).catch(() => undefined);
    } else {
      deps.registrar("warn", "el núcleo no recibió el envío; queda pendiente en la cola", {
        entrega: envio.entrega,
        error: r.error,
      });
      await deps.cola?.registrarFallo(envio.entrega, r.error).catch(() => undefined);
    }
  } else if (config.urlNucleo && !config.secreto) {
    deps.registrar("warn", "hay URL del núcleo pero falta el secreto: no se envía", {
      web: config.web,
    });
  }

  // 6. Aviso por correo.
  if (deps.aviso) {
    try {
      await deps.aviso.enviar(armarAviso(config, envio.entrega, formulario, campos));
      aSalvo = true;
    } catch (e) {
      deps.registrar("error", "no se pudo enviar el aviso por correo", {
        entrega: envio.entrega,
        error: String(e),
      });
    }
  }

  if (!aSalvo) {
    // Último recurso: el envío completo en el registro del servidor, para recuperarlo a mano.
    deps.registrar("error", "ENVÍO SIN RESPALDO: recuperar desde este registro", envio);
    return { tipo: "fallo" };
  }

  deps.registrar("info", "formulario recibido", {
    web: config.web,
    formulario,
    entrega: envio.entrega,
  });
  return { tipo: "aceptado", solicitud: envio.entrega };
}

function armarAviso(
  config: ConfigWeb,
  entrega: string,
  formulario: string,
  campos: Record<string, string>,
): { asunto: string; texto: string; responderA?: string } {
  const definicion = DEFINICIONES[formulario as keyof typeof DEFINICIONES];
  const etiquetas = new Map(definicion.campos.map((c) => [c.nombre, c.etiqueta]));
  const lineas = Object.entries(campos).map(
    ([clave, valor]) => `${etiquetas.get(clave) ?? clave}: ${valor}`,
  );
  const aviso = {
    asunto: `[${config.nombreVisible} · ${formulario}] ${campos.nombre ?? "Sin nombre"}`,
    texto: [
      `Nueva solicitud en ${config.nombreVisible}`,
      `Formulario: ${definicion.titulo} (${formulario})`,
      `Solicitud: ${entrega}`,
      "",
      ...lineas,
      "",
      "Aceptó el aviso de privacidad.",
    ].join("\n"),
  };
  return campos.correo ? { ...aviso, responderA: campos.correo } : aviso;
}

/** Reenvía al núcleo los envíos pendientes de la cola (para cuando el núcleo esté en línea). */
export async function reenviarPendientes(opciones: {
  cola: NonNullable<Dependencias["cola"]>;
  urlNucleo: string;
  secretoDe: (web: string) => string | undefined;
  ahora: () => number;
  fetch: typeof fetch;
  limite?: number;
}): Promise<{ entregados: number; fallidos: number; sinSecreto: number }> {
  const pendientes = await opciones.cola.pendientes(opciones.limite ?? 100);
  const cuenta = { entregados: 0, fallidos: 0, sinSecreto: 0 };
  for (const envio of pendientes) {
    const secreto = opciones.secretoDe(envio.web);
    if (!secreto) {
      cuenta.sinSecreto++;
      continue;
    }
    const r = await entregarAlNucleo({ ...opciones, secreto, envio });
    if (r.ok) {
      await opciones.cola.marcarEntregado(envio.entrega);
      cuenta.entregados++;
    } else {
      await opciones.cola.registrarFallo(envio.entrega, r.error);
      cuenta.fallidos++;
    }
  }
  return cuenta;
}
