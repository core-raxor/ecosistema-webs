import { procesarEnvio } from "./procesar";
import type { ConfigWeb, Dependencias } from "./tipos";

const TAMANO_MAXIMO = 64 * 1024;

function json(cuerpo: unknown, estado: number): Response {
  return new Response(JSON.stringify(cuerpo), {
    status: estado,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}

/** Ip de la persona, según el hosting (Cloudflare o Vercel). */
function ipDe(req: Request): string {
  return (
    req.headers.get("cf-connecting-ip") ??
    req.headers.get("x-real-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "desconocida"
  );
}

/**
 * Crea el manejador HTTP del formulario. En cada app:
 *
 *   // src/app/api/formulario/route.ts
 *   export const POST = crearManejadorFormulario(config, dependencias);
 */
export function crearManejadorFormulario(config: ConfigWeb, deps: Dependencias) {
  return async function POST(req: Request): Promise<Response> {
    const origen = req.headers.get("origin");
    if (config.origenesPermitidos && origen && !config.origenesPermitidos.includes(origen)) {
      return json({ ok: false, error: "Origen no permitido." }, 403);
    }
    if (!req.headers.get("content-type")?.includes("application/json")) {
      return json({ ok: false, error: "Se esperaba JSON." }, 415);
    }
    const texto = await req.text();
    if (texto.length > TAMANO_MAXIMO)
      return json({ ok: false, error: "Envío demasiado grande." }, 413);

    let entrada: unknown;
    try {
      entrada = JSON.parse(texto);
    } catch {
      return json({ ok: false, error: "JSON inválido." }, 400);
    }

    const r = await procesarEnvio(entrada, ipDe(req), config, deps);
    switch (r.tipo) {
      case "aceptado":
        return json({ ok: true, solicitud: r.solicitud }, 200);
      case "invalido":
        return json({ ok: false, errores: r.errores }, 400);
      case "limite":
        return json(
          {
            ok: false,
            error:
              "Recibimos varios envíos seguidos. Espera unos minutos o escríbeme por WhatsApp.",
          },
          429,
        );
      case "fallo":
        return json(
          {
            ok: false,
            error: "No pudimos recibir tu solicitud. Inténtalo de nuevo o escríbeme por WhatsApp.",
          },
          503,
        );
    }
  };
}
