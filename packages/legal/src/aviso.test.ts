import { describe, expect, it } from "vitest";
import { asegurarAvisoListo, marcadoresEn, pendientesLegales } from "./aviso";

describe("aviso de privacidad", () => {
  it("detecta los marcadores que impiden publicar", () => {
    expect(marcadoresEn("Domicilio [VERIFICAR: dirección] y fecha [DEFINIR fecha].")).toEqual([
      "[VERIFICAR: dirección]",
      "[DEFINIR fecha]",
    ]);
    expect(marcadoresEn("Texto sin pendientes.")).toEqual([]);
  });

  it("no tiene pendientes y puede publicarse en producción", () => {
    expect(pendientesLegales()).toEqual([]);
    expect(() => asegurarAvisoListo()).not.toThrow();
  });
});
