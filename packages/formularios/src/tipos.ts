import type { IdFormulario, OrigenOferta } from "@ecosistema/contenido";

/** Un envío tal como se guarda en la cola de respaldo. */
export type EnvioGuardado = {
  entrega: string;
  web: string;
  formulario: string;
  /** JSON exacto del cuerpo (sin firmar: se firma en cada intento con la hora del momento). */
  cuerpo: string;
  /** Cuándo lo recibió el servidor (ISO 8601). */
  recibido: string;
  estado: "pendiente" | "entregado";
  intentos: number;
  ultimoError?: string;
};

/** Cola de respaldo: garantiza que ningún envío se pierda aunque el núcleo no responda. */
export interface Cola {
  guardar(envio: EnvioGuardado): Promise<void>;
  marcarEntregado(entrega: string): Promise<void>;
  registrarFallo(entrega: string, error: string): Promise<void>;
  pendientes(limite: number): Promise<EnvioGuardado[]>;
}

/** Aviso a Fernando por correo de cada envío. */
export interface Aviso {
  enviar(mensaje: { asunto: string; texto: string; responderA?: string }): Promise<void>;
}

/** Límite de envíos por persona (antispam). */
export interface Limitador {
  permitir(clave: string): Promise<boolean>;
}

/** Configuración de una web. La pone la app de cada marca. */
export type ConfigWeb = {
  /** Id de la web en el núcleo (`websites`), kebab-case. */
  web: string;
  /** Nombre que se ve en el asunto del aviso. */
  nombreVisible: string;
  /** Formularios que acepta esta web. */
  formularios: readonly IdFormulario[];
  /** Valores válidos de los campos `oferta` (slugs de las ofertas visibles). */
  opcionesOferta: Partial<Record<OrigenOferta, readonly string[]>>;
  /** Secreto HMAC de esta web. Sin él no se envía al núcleo (pero se guarda y se avisa). */
  secreto: string | undefined;
  /** URL base del núcleo. Vacía = solo cola y aviso. */
  urlNucleo: string | undefined;
  /** Orígenes desde los que se acepta el formulario, p. ej. "https://vaxen.co". */
  origenesPermitidos?: readonly string[];
};

export type Dependencias = {
  cola: Cola | undefined;
  aviso: Aviso | undefined;
  limitador: Limitador | undefined;
  fetch: typeof fetch;
  ahora: () => number;
  nuevaEntrega: (web: string, ahoraMs: number) => string;
  /** Registro del servidor (logs). Nunca recibe datos personales salvo como último recurso. */
  registrar: (nivel: "info" | "warn" | "error", mensaje: string, datos?: unknown) => void;
};

export type Resultado =
  | { tipo: "aceptado"; solicitud: string }
  | { tipo: "invalido"; errores: Record<string, string> }
  | { tipo: "limite" }
  | { tipo: "fallo" };
