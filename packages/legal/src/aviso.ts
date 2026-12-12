import { ECOSISTEMA, MARCAS, correoPrincipal } from "@ecosistema/contenido/cliente";

/**
 * Aviso de privacidad de las 7 webs (un solo responsable: Fernando Paredes Torres).
 * Basado en la LOPDP del Ecuador y su Reglamento. Publicado el 11 de diciembre de 2026 con
 * redacción prudente, por decisión de Fernando, SIN REVISIÓN DE UN ABOGADO: queda pendiente
 * esa revisión (dirección del responsable, región de los proveedores, mecanismo de
 * transferencia internacional y plazo de respuesta del art. 62).
 *
 * Marcadores para futuros cambios:
 *   [DEFINIR …]   dato que falta
 *   [VERIFICAR …] punto que debe confirmar un abogado
 *
 * Si queda alguno, el build de producción falla (ver `asegurarAvisoListo`).
 */

export type Bloque =
  | { tipo: "parrafo"; texto: string }
  | { tipo: "lista"; elementos: readonly string[] }
  | { tipo: "tabla"; columnas: readonly string[]; filas: readonly (readonly string[])[] };

export type SeccionAviso = { titulo: string; bloques: readonly Bloque[] };

const correo = correoPrincipal();
const marcas = MARCAS.map((m) => ECOSISTEMA[m].nombre).join(", ");

export const ULTIMA_ACTUALIZACION = "11 de diciembre de 2026";

export const AVISO: readonly SeccionAviso[] = [
  {
    titulo: "Quién es responsable de tus datos",
    bloques: [
      {
        tipo: "parrafo",
        texto:
          "El responsable del tratamiento de tus datos personales es Fernando Paredes Torres, persona natural, con domicilio en Guayaquil, Ecuador.",
      },
      { tipo: "parrafo", texto: `Este aviso aplica a las webs de sus marcas: ${marcas}.` },
      { tipo: "parrafo", texto: `Contacto para temas de privacidad: ${correo}` },
    ],
  },
  {
    titulo: "Qué datos recogemos",
    bloques: [
      {
        tipo: "parrafo",
        texto: "Solo los que escribes en los formularios o nos envías al contactarnos:",
      },
      {
        tipo: "lista",
        elementos: [
          "Datos de identificación y contacto: nombre, correo electrónico, número de teléfono o WhatsApp y país.",
          "Datos de tu negocio: nombre de la empresa y lo que nos cuentes sobre tu proyecto o necesidad.",
          "Datos técnicos mínimos: fecha y hora del envío y un número de solicitud.",
          "Tu dirección IP, guardada solo unos minutos para evitar envíos masivos (spam).",
        ],
      },
      {
        tipo: "parrafo",
        texto:
          "No pedimos datos sensibles (salud, origen étnico, creencias, datos biométricos, etc.). Por favor no los incluyas en tus mensajes.",
      },
      {
        tipo: "parrafo",
        texto:
          "No cobramos dentro de estas webs. Si contratas algo, te enviamos un enlace de pago de un proveedor externo; los datos de tu tarjeta los recibe ese proveedor, nunca nosotros.",
      },
    ],
  },
  {
    titulo: "Para qué usamos tus datos",
    bloques: [
      {
        tipo: "lista",
        elementos: [
          "Responder tu solicitud de contacto, cotización o mentoría.",
          "Preparar y enviarte una propuesta y, si aceptas, el enlace de pago correspondiente.",
          "Dar seguimiento a tu solicitud.",
          "Llevar un registro interno de las solicitudes recibidas.",
        ],
      },
      {
        tipo: "parrafo",
        texto: "No vendemos tus datos ni los usamos para publicidad de terceros.",
      },
    ],
  },
  {
    titulo: "Base legal",
    bloques: [
      {
        tipo: "lista",
        elementos: [
          "Tu consentimiento, que das al marcar la casilla de aceptación antes de enviar el formulario.",
          "Las medidas precontractuales que tú solicitas, como preparar una cotización.",
        ],
      },
      {
        tipo: "parrafo",
        texto: `Puedes retirar tu consentimiento en cualquier momento escribiendo a ${correo}. Retirarlo no afecta lo hecho antes.`,
      },
    ],
  },
  {
    titulo: "Con quién compartimos tus datos",
    bloques: [
      {
        tipo: "parrafo",
        texto:
          "Para operar las webs usamos proveedores que tratan datos por cuenta nuestra (encargados del tratamiento):",
      },
      {
        tipo: "tabla",
        columnas: ["Proveedor", "Para qué", "Dónde"],
        filas: [
          [
            "Vercel (alojamiento)",
            "Alojar las webs y procesar el envío del formulario",
            "Estados Unidos y red global",
          ],
          [
            "Upstash",
            "Guardar de forma segura cada solicitud y limitar envíos repetidos",
            "Estados Unidos",
          ],
          ["Resend", "Enviarnos un aviso por correo con tu solicitud", "Estados Unidos"],
          [
            "Zoho (correo)",
            "Recibir y responder tus mensajes",
            "Centros de datos del proveedor, fuera del Ecuador",
          ],
          ["WhatsApp (Meta)", "Solo si decides escribirnos por WhatsApp", "Estados Unidos y otros"],
          ["PayPal", "Procesar pagos cuando contratas, mediante enlace de pago", "Estados Unidos"],
        ],
      },
      {
        tipo: "parrafo",
        texto: "También compartiremos datos con autoridades cuando la ley lo exija.",
      },
    ],
  },
  {
    titulo: "Transferencias internacionales",
    bloques: [
      {
        tipo: "parrafo",
        texto:
          "Algunos proveedores están fuera del Ecuador, principalmente en Estados Unidos. Solo usamos proveedores que ofrecen garantías adecuadas de protección de datos en sus condiciones de servicio.",
      },
    ],
  },
  {
    titulo: "Cuánto tiempo guardamos tus datos",
    bloques: [
      {
        tipo: "lista",
        elementos: [
          "Si no llegamos a trabajar juntos: 24 meses desde tu último contacto; luego los eliminamos.",
          "Si eres cliente: mientras dure la relación y después el tiempo que exijan las obligaciones legales, tributarias y contables.",
          "Tu dirección IP para evitar spam: unos minutos.",
        ],
      },
    ],
  },
  {
    titulo: "Tus derechos",
    bloques: [
      {
        tipo: "parrafo",
        texto: "Según la LOPDP puedes ejercer en cualquier momento tus derechos de:",
      },
      {
        tipo: "lista",
        elementos: [
          "Acceso: saber qué datos tuyos tenemos.",
          "Rectificación y actualización: corregir datos inexactos o incompletos.",
          "Eliminación: pedir que borremos tus datos.",
          "Oposición: oponerte a un tratamiento.",
          "Portabilidad: recibir tus datos en un formato estructurado.",
          "Suspensión del tratamiento.",
          "No ser objeto de decisiones basadas únicamente en tratamientos automatizados.",
        ],
      },
      {
        tipo: "parrafo",
        texto: `Cómo ejercerlos: escribe a ${correo} con el asunto "Derechos de datos personales", indicando tu nombre completo y un medio de contacto, el derecho que quieres ejercer y los datos a los que se refiere tu solicitud.`,
      },
      {
        tipo: "parrafo",
        texto:
          "Responderemos en un plazo máximo de 15 días. Si tu solicitud no está clara, te pediremos aclararla una sola vez.",
      },
      {
        tipo: "parrafo",
        texto:
          "Si consideras que no atendimos tu solicitud correctamente, puedes presentar un reclamo ante la Superintendencia de Protección de Datos Personales del Ecuador.",
      },
    ],
  },
  {
    titulo: "Seguridad",
    bloques: [
      {
        tipo: "parrafo",
        texto:
          "Protegemos tus datos con conexiones cifradas (HTTPS), firma digital de cada envío entre la web y nuestro sistema interno, acceso restringido y credenciales guardadas fuera del código. Si ocurriera una vulneración que ponga en riesgo tus derechos, te avisaremos y notificaremos a la autoridad en los plazos que fija la ley.",
      },
    ],
  },
  {
    titulo: "Cookies",
    bloques: [
      {
        tipo: "parrafo",
        texto:
          "Estas webs no usan cookies de publicidad ni de seguimiento. Si en el futuro se añade analítica, actualizaremos este aviso y pediremos tu consentimiento.",
      },
    ],
  },
  {
    titulo: "Menores de edad",
    bloques: [
      {
        tipo: "parrafo",
        texto:
          "Nuestros servicios están dirigidos a personas mayores de 18 años. No recogemos a sabiendas datos de menores.",
      },
    ],
  },
  {
    titulo: "Cambios a este aviso",
    bloques: [
      {
        tipo: "parrafo",
        texto:
          "Si cambiamos este aviso, publicaremos la nueva versión en esta página con su fecha de actualización. Si el cambio es importante, te lo comunicaremos por los medios de contacto que nos diste.",
      },
    ],
  },
];

const MARCADOR = /\[(DEFINIR|VERIFICAR)[^\]]*\]/g;

/** Marcadores [DEFINIR …] o [VERIFICAR …] que contiene un texto. */
export function marcadoresEn(texto: string): string[] {
  return texto.match(MARCADOR) ?? [];
}

/** Marcadores pendientes del aviso (datos que faltan o puntos para el abogado). */
export function pendientesLegales(): string[] {
  const textos: string[] = [ULTIMA_ACTUALIZACION];
  for (const s of AVISO) {
    for (const b of s.bloques) {
      if (b.tipo === "parrafo") textos.push(b.texto);
      else if (b.tipo === "lista") textos.push(...b.elementos);
      else textos.push(...b.filas.flat());
    }
  }
  return textos.flatMap(marcadoresEn);
}

/** Lanza un error si el aviso tiene pendientes. Las apps lo llaman al compilar en producción. */
export function asegurarAvisoListo(): void {
  const pendientes = pendientesLegales();
  if (pendientes.length > 0) {
    throw new Error(
      "[legal] El aviso de privacidad tiene pendientes y no puede publicarse en producción:\n" +
        pendientes.map((p) => `  - ${p}`).join("\n"),
    );
  }
}
