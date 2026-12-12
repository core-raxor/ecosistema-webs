import { describe, expect, it } from "vitest";
import { crearSitemap, urlCanonica } from "./index";

describe("seo", () => {
  it("las URLs canónicas usan siempre el dominio de producción", () => {
    expect(urlCanonica({ dominio: "ixera.co" })).toBe("https://ixera.co");
    expect(urlCanonica({ dominio: "ixera.co" }, "/productos")).toBe("https://ixera.co/productos");
  });

  it("el sitemap da prioridad 1 a la portada", () => {
    const s = crearSitemap(
      { dominio: "ixera.co" },
      [{ ruta: "/" }, { ruta: "/contacto" }],
      new Date(0),
    );
    expect(s.map((x) => [x.url, x.priority])).toEqual([
      ["https://ixera.co", 1],
      ["https://ixera.co/contacto", 0.7],
    ]);
  });
});
