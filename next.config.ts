import type { NextConfig } from "next";

// Adresse propre du site sur Vercel. www.agencilab.com est appelé à être servi par l'application Agencilab, qui passe à ce
// site toute adresse qu'elle ne sert pas elle-même. Les fichiers de Next (/_next/static) et les images optimisées
// (/_next/image) de ce site doivent alors venir de son adresse propre : sur www.agencilab.com, /_next appartient à
// l'application. Vercel sert ces fichiers avec access-control-allow-origin: *, les polices passent donc.
// Seulement en production : un aperçu garde ses propres fichiers.
const ORIGINE = "https://agencilab-website.vercel.app";
const production = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  assetPrefix: production ? ORIGINE : undefined,
  images: production ? { path: `${ORIGINE}/_next/image` } : undefined,
  async redirects() {
    return [
      // L'ancienne URL /turnoff a été renommée en /sevrage.
      // Redirect permanent (301) pour ne perdre aucune ad ni lien existant.
      {
        source: "/turnoff",
        destination: "/sevrage",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      // /alicia-vision/* est servi par le repo `alicia` (déployé sur Vercel
      // sous le projet alicia). On garde l'URL agencilab.com côté navigateur
      // via une rewrite (proxy transparent · pas un redirect).
      {
        source: "/alicia-vision",
        destination: "https://alicia.vercel.app/alicia-vision",
      },
      {
        source: "/alicia-vision/:path*",
        destination: "https://alicia.vercel.app/alicia-vision/:path*",
      },
    ];
  },
};

export default nextConfig;
