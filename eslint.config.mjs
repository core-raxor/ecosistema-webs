// Configuración de ESLint del monorepo.
//
// Además del estilo, este archivo protege la arquitectura por capas:
//
//   apps/<marca>            → puede usar todos los paquetes; nunca otra app
//   packages/legal          → contenido, diseno
//   packages/diseno         → contenido
//   packages/seo            → contenido
//   packages/formularios    → contenido (solo servidor, sin React)
//   packages/contenido      → HOJA: nada interno
//
// Ningún paquete importa de una app, y los paquetes compartidos no pueden
// nombrar marcas: lo específico de una marca vive en su app.
//
// No modificar sin aprobación explícita (ver CLAUDE.md).

import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier/flat";
import { defineConfig, globalIgnores } from "eslint/config";

const MARCAS = ["kyrexis", "ixera", "nixen", "vaxen", "dextor", "raxor", "aelor"];

const PAQUETES = ["contenido", "formularios", "diseno", "seo", "legal"];

/** Patrones que ningún paquete puede importar: las apps. */
const prohibidoApps = [
  {
    group: ["@ecosistema/web-*", "**/apps/**", "@/*"],
    message: "Un paquete compartido no puede importar de una app.",
  },
];

/** Prohíbe importar los paquetes internos indicados. */
function prohibirPaquetes(nombres, motivo) {
  return nombres.map((nombre) => ({
    group: [`@ecosistema/${nombre}`, `@ecosistema/${nombre}/*`],
    message: motivo,
  }));
}

/** Regla de importaciones de un paquete: solo puede usar los permitidos. */
function capaDePaquete(paquete, permitidos, extra = []) {
  const prohibidos = PAQUETES.filter((p) => p !== paquete && !permitidos.includes(p));
  return {
    files: [`packages/${paquete}/**/*.{ts,tsx}`],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            ...prohibidoApps,
            ...prohibirPaquetes(
              prohibidos,
              `packages/${paquete} solo puede importar: ${permitidos.join(", ") || "nada interno"}.`,
            ),
            ...extra,
          ],
        },
      ],
    },
  };
}

const sinReact = [
  {
    group: ["react", "react-dom", "react/*", "next", "next/*"],
    message: "Este paquete es lógica pura de servidor: no puede depender de React ni de Next.",
  },
];

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  prettierConfig,

  globalIgnores([
    "**/.next/**",
    "**/out/**",
    "**/build/**",
    "**/dist/**",
    "**/coverage/**",
    "**/node_modules/**",
    "**/.turbo/**",
    "**/next-env.d.ts",
  ]),

  {
    rules: {
      // Solo App Router: no hay carpeta pages/.
      "@next/next/no-html-link-for-pages": "off",
      "no-console": ["warn", { allow: ["warn", "error", "info"] }],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        {
          argsIgnorePattern: "^_",
          varsIgnorePattern: "^_",
          caughtErrorsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" },
      ],
      "@typescript-eslint/no-explicit-any": "error",
      "react/react-in-jsx-scope": "off",
    },
  },

  // ---------------------------------------------------------------------------
  // Capas de los paquetes
  // ---------------------------------------------------------------------------
  capaDePaquete("contenido", [], sinReact),
  capaDePaquete("formularios", ["contenido"], sinReact),
  capaDePaquete("seo", ["contenido"]),
  capaDePaquete("diseno", ["contenido"]),
  capaDePaquete("legal", ["contenido", "diseno"]),

  // diseno y legal llegan al navegador: de contenido solo pueden traer valores desde
  // "@ecosistema/contenido/cliente" (sin zod). Los tipos sí pueden venir de la entrada principal.
  {
    files: ["packages/{diseno,legal}/**/*.{ts,tsx}"],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          paths: [
            {
              name: "@ecosistema/contenido",
              allowTypeImports: true,
              message:
                'Importa valores desde "@ecosistema/contenido/cliente": la entrada principal incluye zod y lo mandaría al navegador.',
            },
          ],
        },
      ],
    },
  },

  // Los paquetes compartidos no nombran marcas (contenido sí: define el catálogo).
  {
    files: ["packages/{formularios,seo,diseno,legal}/**/*.{ts,tsx}"],
    ignores: ["**/*.test.ts", "**/*.test.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector: `Literal[value=/^(${MARCAS.join("|")})$/i]`,
          message:
            "Un paquete compartido no puede tener lógica por marca. Lleva la variación a la app de la marca.",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  // Apps: usan paquetes, nunca otra app
  // ---------------------------------------------------------------------------
  {
    files: ["apps/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@ecosistema/web-*", "**/apps/**", "../../*/src/**"],
              message:
                "Una app no puede importar de otra app. Lo común va en un paquete de packages/.",
            },
          ],
        },
      ],
    },
  },
]);
