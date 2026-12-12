import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  transpilePackages: [
    "@ecosistema/contenido",
    "@ecosistema/diseno",
    "@ecosistema/formularios",
    "@ecosistema/legal",
    "@ecosistema/seo",
  ],
  // Rutas de la web anterior: se redirigen para no perder lo que Google ya conoce.
  async redirects() {
    return [
      { source: "/gracias", destination: "/contacto", permanent: true },
      { source: "/contact", destination: "/contacto", permanent: true },
      { source: "/apply", destination: "/contacto", permanent: true },
      { source: "/dev/:ruta*", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:ruta*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default config;
