import { crearManejadorFormulario, dependenciasDesdeEntorno } from "@ecosistema/formularios";
import { configFormulario } from "@/sitio";

/**
 * Recibe los formularios de la web. Aquí, en el servidor, se valida, se guarda en la cola,
 * se firma (HMAC) y se envía al núcleo. El secreto nunca llega al navegador.
 */
let manejador: ReturnType<typeof crearManejadorFormulario> | undefined;

export async function POST(req: Request): Promise<Response> {
  manejador ??= crearManejadorFormulario(configFormulario(), dependenciasDesdeEntorno(process.env));
  return manejador(req);
}
