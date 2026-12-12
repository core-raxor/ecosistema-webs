/**
 * Agente de Nixen en pixel art: una figura abstracta de 8 × 10 (cabeza, cuerpo y piernas),
 * sin rostro. Se usa en la escena del hero, en las tarjetas y en la llamada final.
 */
export function AgentePixel({ x = 0, y = 0 }: { x?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} shapeRendering="crispEdges">
      <rect x="2" y="0" width="4" height="3" className="fill-acento" />
      <rect x="1" y="3" width="6" height="4" className="fill-acento" />
      <rect x="3" y="4" width="2" height="2" className="fill-sobre-acento" />
      <rect x="2" y="7" width="1" height="3" className="fill-acento" />
      <rect x="5" y="7" width="1" height="3" className="fill-acento" />
    </g>
  );
}
