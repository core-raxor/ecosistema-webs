import { crearRobots } from "@ecosistema/seo";
import { sitio } from "@/sitio";

export default function robots() {
  return crearRobots(sitio);
}
