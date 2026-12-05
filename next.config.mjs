/** @type {import('next').NextConfig} */
//
// Maame (dépôt à part depuis le 06/12/2026) : appli vocale bambara, servie sur maame.classinus.com.
// Séparée de classinus-frontend : pas d'export statique Capacitor, pas de réécriture par adresse (la page bambara
// est l'accueil), pas de bloc staging propre à Classinus.

// Les adresses de test *.vercel.app ne doivent pas être indexées ; l'adresse de Maame, elle, doit l'être.
const enteteNoindexTest = {
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

// L'ancienne adresse /bambara (page de Classinus, puis première adresse de Maame) renvoie vers l'accueil.
const redirections = {
  async redirects() {
    return [{ source: "/bambara", destination: "/", permanent: true }];
  },
};

const nextConfig = {
  ...redirections,
  ...enteteNoindexTest,
  // Heure de construction (millisecondes), lue par lib/miseAJourOta.ts.
  env: {
    NEXT_PUBLIC_BUILD_TIME: process.env.NEXT_PUBLIC_BUILD_TIME || String(Date.now()),
  },
  // Le paquet @touchcastllc/napster-companion-api charge deux bibliothèques de suivi du visage qu'il déclare
  // optionnelles (@tensorflow/tfjs et @tensorflow-models/face-landmarks-detection). Elles ne sont pas installées et
  // le suivi du visage n'est jamais activé : sans ces deux lignes, le build échoue (« Module not found »).
  webpack: (config) => {
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...(config.resolve.alias || {}),
      "@tensorflow/tfjs": false,
      "@tensorflow-models/face-landmarks-detection": false,
    };
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
