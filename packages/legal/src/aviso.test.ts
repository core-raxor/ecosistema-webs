import { describe, expect, it } from "vitest";
import { asegurarAvisoListo, pendientesLegales } from "./aviso";

describe("aviso de privacidad", () => {
  it("detecta los pendientes del borrador e impide publicarlo en producción", () => {
    expect(pendientesLegales().length).toBeGreaterThan(0);
    expect(() => asegurarAvisoListo()).toThrow(/aviso de privacidad tiene pendientes/);
  });
});
