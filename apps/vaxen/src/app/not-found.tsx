import { Contenedor, EnlaceBoton, Rotulo } from "@ecosistema/diseno";

export default function NoEncontrada() {
  return (
    <Contenedor className="flex min-h-[80svh] flex-col items-start justify-center pt-24">
      <Rotulo>Error 404</Rotulo>
      <h1 className="mt-5 text-4xl font-semibold sm:text-5xl">Esta página no existe.</h1>
      <p className="mt-4 text-texto-suave">Puede que el enlace haya cambiado.</p>
      <div className="mt-8 flex gap-3">
        <EnlaceBoton href="/">Ir al inicio</EnlaceBoton>
        <EnlaceBoton href="/contacto" variante="secundario">
          Contacto
        </EnlaceBoton>
      </div>
    </Contenedor>
  );
}
