import { describe, expect, it } from "vitest";
import {
  CONTACTO,
  ContenidoKyrexis,
  ContenidoMarca,
  DEFINICIONES,
  FORMULARIOS,
  Producto,
  asegurarPublicable,
  correoDeMarca,
  enlaceWhatsApp,
  mensajeWhatsApp,
  mostrarBorradores,
  porDefinir,
  textosPorDefinirVisibles,
  visibles,
  type ContenidoKyrexisEntrada,
  type ContenidoMarcaEntrada,
} from "./index";

const productoBorrador: ContenidoMarcaEntrada["productos"][number] = {
  tipo: "producto",
  slug: "producto-1",
  nombre: porDefinir("nombre del producto"),
  resumen: porDefinir("resumen"),
  descripcion: porDefinir("descripción"),
  incluye: [porDefinir("qué incluye")],
  precio: { tipo: "por-definir" },
  orden: 1,
  estado: "borrador",
};

const marcaMinima: ContenidoMarcaEntrada = {
  marca: "vaxen",
  lema: "Chatbots que convierten conversaciones en prospectos",
  hero: { titulo: "Título", subtitulo: "Subtítulo" },
  secciones: {
    productos: { titulo: "Productos", descripcion: "Descripción" },
    servicios: { titulo: "Servicios", descripcion: "Descripción" },
    proceso: { titulo: "Proceso" },
    preguntas: { titulo: "Preguntas" },
    cierre: { titulo: "Cierre" },
  },
  productos: [productoBorrador],
  servicios: [],
  proceso: [],
  preguntas: [],
  seo: { titulo: "Vaxen", descripcion: "Chatbots para webs y WhatsApp." },
};

describe("ofertas", () => {
  it("un borrador puede tener marcadores y precio por definir", () => {
    expect(Producto.safeParse(productoBorrador).success).toBe(true);
  });

  it("una oferta publicada no puede tener marcadores ni precio por definir", () => {
    expect(Producto.safeParse({ ...productoBorrador, estado: "publicado" }).success).toBe(false);
    const real = {
      ...productoBorrador,
      nombre: "Chatbot web",
      resumen: "Un chatbot para tu web.",
      descripcion: "Descripción real.",
      incluye: ["Base de conocimiento"],
      estado: "publicado",
    };
    expect(Producto.safeParse(real).success).toBe(false); // precio aún por definir
    expect(Producto.safeParse({ ...real, precio: { tipo: "cotizar" } }).success).toBe(true);
  });

  it("no acepta slugs repetidos ni slugs que no sean kebab-case", () => {
    const repetidos = { ...marcaMinima, productos: [productoBorrador, productoBorrador] };
    expect(ContenidoMarca.safeParse(repetidos).success).toBe(false);
    const malSlug = { ...marcaMinima, productos: [{ ...productoBorrador, slug: "Producto 1" }] };
    expect(ContenidoMarca.safeParse(malSlug).success).toBe(false);
  });
});

describe("referencia descriptiva (Jarvis / Ultron)", () => {
  it('solo como "estilo …" o "tipo …", nunca sola ni con Marvel', () => {
    const con = (referencia: string) =>
      ContenidoMarca.safeParse({ ...marcaMinima, referencia }).success;
    expect(con("estilo Jarvis")).toBe(true);
    expect(con("tipo Ultron")).toBe(true);
    expect(con("Jarvis")).toBe(false);
    expect(con("estilo Jarvis de Marvel")).toBe(false);
  });
});

describe("visibilidad", () => {
  it("muestra borradores solo cuando el entorno lo dice explícitamente", () => {
    expect(mostrarBorradores({ NODE_ENV: "development" })).toBe(true);
    expect(mostrarBorradores({ VERCEL_ENV: "preview" })).toBe(true);
    expect(mostrarBorradores({ VERCEL_ENV: "production" })).toBe(false);
    expect(mostrarBorradores({ ENTORNO: "vista-previa" })).toBe(true);
    expect(mostrarBorradores({ ENTORNO: "produccion", NODE_ENV: "development" })).toBe(false);
    expect(mostrarBorradores({ NODE_ENV: "production" })).toBe(false);
    expect(mostrarBorradores({})).toBe(false);
  });

  it("en producción solo quedan los publicados, ordenados", () => {
    const lista = [
      { estado: "publicado", orden: 2, id: "b" },
      { estado: "borrador", orden: 0, id: "x" },
      { estado: "publicado", orden: 1, id: "a" },
    ];
    expect(visibles(lista, { mostrarBorradores: false }).map((x) => x.id)).toEqual(["a", "b"]);
    expect(visibles(lista, { mostrarBorradores: true }).map((x) => x.id)).toEqual(["x", "a", "b"]);
  });

  it("detecta marcadores que se verían en producción y omite borradores y ocultos", () => {
    const contenido = ContenidoMarca.parse(marcaMinima);
    expect(textosPorDefinirVisibles(contenido)).toEqual([]);
    const conHero = { ...contenido, hero: { ...contenido.hero, titulo: porDefinir("título") } };
    expect(textosPorDefinirVisibles(conHero)).toEqual(["hero.titulo"]);
    expect(() => asegurarPublicable("Vaxen", conHero)).toThrow(/hero\.titulo/);
  });
});

describe("Kyrexis", () => {
  const kyrexis: ContenidoKyrexisEntrada = {
    marca: "kyrexis",
    lema: "Lema",
    hero: { titulo: "Título", subtitulo: "Subtítulo" },
    sobreMi: { titular: "Titular", parrafos: ["Párrafo"] },
    casos: [],
    mentorias: [],
    serviciosEspecializados: [],
    cursos: { estado: "oculto" },
    comunidad: { estado: "oculto" },
    preguntas: [],
    seo: { titulo: "Kyrexis", descripcion: "Descripción" },
  };

  it("cursos y comunidad pueden estar ocultos sin más datos", () => {
    expect(ContenidoKyrexis.safeParse(kyrexis).success).toBe(true);
  });

  it("una comunidad activa exige precio y enlace de suscripción", () => {
    const activa = { ...kyrexis, comunidad: { estado: "activo" } };
    expect(ContenidoKyrexis.safeParse(activa).success).toBe(false);
  });
});

describe("contacto", () => {
  it("arma el correo + por marca y el enlace de WhatsApp", () => {
    expect(correoDeMarca("vaxen")).toBe("fernandoparedestorres+vaxen@kyrexis.com");
    expect(enlaceWhatsApp(mensajeWhatsApp("vaxen"))).toBe(
      `https://wa.me/${CONTACTO.whatsapp}?text=Hola%2C%20vengo%20de%20Vaxen.`,
    );
  });
});

describe("definiciones de formularios", () => {
  it("cumplen el contrato del núcleo: snake_case, ≤ 50 campos, textos ≤ 5000, sin repetidos", () => {
    for (const id of FORMULARIOS) {
      const campos = DEFINICIONES[id].campos;
      expect(id).toMatch(/^[a-z][a-z0-9-]{1,59}$/);
      expect(campos.length).toBeLessThanOrEqual(50);
      expect(new Set(campos.map((c) => c.nombre)).size).toBe(campos.length);
      for (const c of campos) {
        expect(c.nombre).toMatch(/^[a-z][a-z0-9_]{0,59}$/);
        if ("max" in c) expect(c.max).toBeLessThanOrEqual(5000);
      }
    }
  });
});
