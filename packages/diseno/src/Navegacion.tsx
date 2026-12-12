import Link from "next/link";
import { ActivarAnimaciones } from "./ActivarAnimaciones";
import { Logotipo } from "./LogoKyrexis";
import { claseBoton } from "./Diseno";
import { MenuMovil, type EnlaceNav } from "./MenuMovil";

/**
 * Navegación fija (vidrio: flota sobre el contenido).
 * La referencia descriptiva ("estilo Jarvis") va junto al nombre, en tamaño menor.
 */
export function Navegacion({
  nombre,
  referencia,
  enlaces,
  accion,
}: {
  nombre: string;
  referencia?: string | undefined;
  enlaces: readonly EnlaceNav[];
  accion: EnlaceNav;
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Principal"
        className="relative mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full pr-2 pl-5"
      >
        {/* Fondo de vidrio en su propia capa: se desvanece arriba del todo y vuelve al bajar. */}
        <span aria-hidden="true" className="nav-fondo vidrio absolute inset-0 -z-10 rounded-full" />
        <Link href="/" className="flex items-baseline gap-3 rounded-full">
          <Logotipo nombre={nombre} />
          {referencia ? (
            <span className="hidden font-mono text-[11px] tracking-wider text-texto-tenue lg:inline">
              {referencia}
            </span>
          ) : null}
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {enlaces.map((e) => (
            <li key={e.href}>
              <Link
                href={e.href}
                className="enlace-nav relative rounded-full px-4 py-2 text-sm text-texto-suave transition-colors hover:text-texto"
              >
                {e.etiqueta}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <Link href={accion.href} className={claseBoton("primario", "min-h-10 py-2")}>
              {accion.etiqueta}
            </Link>
          </li>
        </ul>

        <MenuMovil enlaces={enlaces} accion={accion} />
      </nav>
      <ActivarAnimaciones />
    </header>
  );
}
