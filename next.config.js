/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
  async redirects() {
    return [
      // El artículo de Bristol se retiró el 10-oct-2026: los enlaces antiguos van al blog
      { source: '/blog/km0-bristol-guia', destination: '/blog/', permanent: false },
      // 29-dic-2026: mientras no se cobra, la ruta de producto de pago queda
      // cerrada con redirección temporal (reversible) a la portada.
      { source: '/producto/ritual-descanso', destination: '/', permanent: false },
      { source: '/producto', destination: '/', permanent: false },
    ];
  },
  // Portada: web exacta hecha en Muse (artefacto quantum-holistic v20).
  // El resto de rutas indexadas (/diccionario/, /blog/, etc.) no se tocan.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/exacta/' },
      ],
    };
  },
};

module.exports = nextConfig;
