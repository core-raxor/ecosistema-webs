import { TextoContenido } from "@ecosistema/diseno";

/** Párrafos de "sobre mí" (un párrafo POR DEFINIR se ve como hueco señalado). */
export function Parrafos({ parrafos }: { parrafos: readonly string[] }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-texto-suave">
      {parrafos.map((p, i) => (
        <p key={i}>
          <TextoContenido texto={p} />
        </p>
      ))}
    </div>
  );
}
