import { Contenedor } from "@ecosistema/diseno";
import { AvisoDePrivacidad } from "@ecosistema/legal";
import { metadatosDePagina } from "@ecosistema/seo";

export const metadata = metadatosDePagina({
  titulo: "Aviso de privacidad",
  descripcion:
    "Cómo tratamos tus datos personales: qué recogemos, para qué, con quién y cómo ejercer tus derechos.",
  ruta: "/aviso-de-privacidad",
});

export default function Aviso() {
  return (
    <Contenedor className="pt-36 pb-24 sm:pt-44">
      <AvisoDePrivacidad />
    </Contenedor>
  );
}
