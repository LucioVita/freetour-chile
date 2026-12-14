const nextConfig = {
  // Ancla el tracing del build a la raíz del proyecto (evita que Next tome lockfiles
  // de directorios superiores en el servidor de Hostinger).
  outputFileTracingRoot: process.cwd(),
  eslint: {
    // El build de Hostinger no debe romperse por lint; se corre aparte con `npm run lint`.
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
