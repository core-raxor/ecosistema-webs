import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { FORMATO_ENTREGA, firmar, horaUnix, nuevaEntrega } from "./firma";

/** Réplica de `firmarWebhook` del núcleo (jarvis-os/engines/automation-engine/src/firma.ts). */
function firmaDelNucleo(secreto: string, hora: string, entrega: string, cuerpo: string): string {
  const h = createHmac("sha256", secreto);
  h.update(`${hora}.${entrega}.`);
  h.update(cuerpo);
  return `sha256=${h.digest("hex")}`;
}

describe("firma", () => {
  it("coincide con la del núcleo, también con acentos y emojis en el cuerpo", async () => {
    const cuerpo = JSON.stringify({ web: "vaxen", campos: { nombre: "Begoña Ñúñez 🚀" } });
    const firma = await firmar(
      "secreto-de-prueba",
      "1765440000",
      "vaxen-20261211-abcd2345",
      cuerpo,
    );
    expect(firma).toBe(
      firmaDelNucleo("secreto-de-prueba", "1765440000", "vaxen-20261211-abcd2345", cuerpo),
    );
    expect(firma).toMatch(/^sha256=[0-9a-f]{64}$/);
  });

  it("cambia si cambia cualquier parte", async () => {
    const a = await firmar("s", "1", "e-1", "{}");
    expect(await firmar("s2", "1", "e-1", "{}")).not.toBe(a);
    expect(await firmar("s", "2", "e-1", "{}")).not.toBe(a);
    expect(await firmar("s", "1", "e-2", "{}")).not.toBe(a);
    expect(await firmar("s", "1", "e-1", "{ }")).not.toBe(a);
  });

  it("rechaza secreto vacío y entregas con formato inválido", async () => {
    await expect(firmar("", "1", "e-1", "{}")).rejects.toThrow();
    await expect(firmar("s", "1", "con espacio", "{}")).rejects.toThrow();
  });

  it("la hora va en segundos Unix", () => {
    expect(horaUnix(1765440000999)).toBe("1765440000");
  });

  it("las entregas son legibles, únicas y con el formato del núcleo", () => {
    const ahora = Date.UTC(2026, 11, 11);
    const ids = new Set(Array.from({ length: 500 }, () => nuevaEntrega("vaxen", ahora)));
    expect(ids.size).toBe(500);
    for (const id of ids) {
      expect(id).toMatch(/^vaxen-20261211-[a-z0-9]{8}$/);
      expect(FORMATO_ENTREGA.test(id)).toBe(true);
    }
  });
});
