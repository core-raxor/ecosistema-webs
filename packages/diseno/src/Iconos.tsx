import { cx } from "./utilidades";

type PropsIcono = { className?: string };

const base = "size-5 shrink-0";

/** Ícono de WhatsApp genérico (burbuja con auricular), dibujo propio. */
export function IconoWhatsApp({ className }: PropsIcono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={cx(base, className)}>
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        d="M4.5 19.5l1.1-3.6A8 8 0 1 1 8.4 18.6z"
      />
      <path
        fill="currentColor"
        d="M9.2 8.3c.2-.4.4-.4.6-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.4 1.9 2.5 2.5l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.5-.4.7-.5.4-1.2.6-2 .4-2.4-.6-4.4-2.6-5-5-.2-.8 0-1.5.4-2z"
      />
    </svg>
  );
}

export function IconoCorreo({ className }: PropsIcono) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={cx(base, className)}>
      <rect
        x="3.5"
        y="5.5"
        width="17"
        height="13"
        rx="2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M4 7l8 6 8-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconoFlecha({ className }: PropsIcono) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cx("size-4 shrink-0", className)}
    >
      <path
        d="M5 12h13M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconoCheck({ className }: PropsIcono) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={cx("size-4 shrink-0", className)}
    >
      <path
        d="M5 12.5l4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
