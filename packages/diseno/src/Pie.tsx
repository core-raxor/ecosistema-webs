import { CONTACTO, ECOSISTEMA, MARCAS, type Marca } from "@ecosistema/contenido/cliente";
import Link from "next/link";
import { DatosContacto } from "./Contacto";
import { Contenedor } from "./Diseno";
import { Logotipo } from "./LogoKyrexis";
import type { EnlaceNav } from "./MenuMovil";

/** Pie común: navegación, contacto, el resto del ecosistema y el aviso de privacidad. */
export function Pie({
  marca,
  nombre,
  lema,
  enlaces,
}: {
  marca: Marca;
  nombre: string;
  lema: string;
  enlaces: readonly EnlaceNav[];
}) {
  const otras = MARCAS.filter((m) => m !== marca).map((m) => ECOSISTEMA[m]);
  return (
    <footer className="pie relative border-t border-borde pt-16 pb-10">
      <Contenedor>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logotipo nombre={nombre} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-texto-suave">{lema}</p>
            <p className="mt-6 max-w-xs text-xs leading-relaxed text-texto-tenue">
              {CONTACTO.fraseConfianza}
            </p>
          </div>

          <nav aria-label="Pie" className="md:col-span-2">
            <h2 className="mb-4 font-mono text-xs tracking-[0.16em] text-texto-tenue uppercase">
              Navegar
            </h2>
            <ul className="space-y-2 text-sm">
              {enlaces.map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="text-texto-suave hover:text-texto">
                    {e.etiqueta}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="mb-4 font-mono text-xs tracking-[0.16em] text-texto-tenue uppercase">
              Contacto
            </h2>
            <DatosContacto marca={marca} />
          </div>

          <nav aria-label="Ecosistema" className="md:col-span-3">
            <h2 className="mb-4 font-mono text-xs tracking-[0.16em] text-texto-tenue uppercase">
              Ecosistema Kyrexis
            </h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {otras.map((f) => (
                <li key={f.marca}>
                  <a href={`https://${f.dominio}`} className="text-texto-suave hover:text-texto">
                    {f.nombre}
                    <span className="block text-xs text-texto-tenue">{f.vende}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-borde pt-6 text-xs text-texto-tenue sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Fernando Paredes Torres · {nombre}
          </p>
          <Link href="/aviso-de-privacidad" className="hover:text-texto">
            Aviso de privacidad
          </Link>
        </div>
      </Contenedor>
    </footer>
  );
}
