import type { NextConfig } from "next";

const locales = ["pt", "es", "en"];

// Páginas de projeto do site anterior e o caso correspondente no portfólio novo
const projects = {
  "catalogo-de-produtos": "catalogo",
  "frente-de-caixa": "frente-de-caixa",
  "emissor-de-notas-fiscais": "emissor",
};

const nextConfig: NextConfig = {
  // O portfólio é estático e fica em public/: uma página HTML por idioma
  async rewrites() {
    return {
      beforeFiles: [
        ...locales.map((l) => ({ source: `/${l}`, destination: `/${l}.html` })),
        { source: "/leads", destination: "/leads/index.html" },
        { source: "/proposta", destination: "/proposta/index.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  // /leads e /proposta não são listadas: abrem só para quem tem o link e ficam fora dos buscadores
  async headers() {
    return ["/leads", "/leads/:path*", "/proposta", "/proposta/:path*"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
    }));
  },
  async redirects() {
    return locales.flatMap((l) =>
      Object.entries(projects).map(([from, to]) => ({
        source: `/${l}/projetos/${from}`,
        destination: `/${l}#${to}`,
        permanent: false,
      })),
    );
  },
};

export default nextConfig;
