/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "pub-435668dd3e6b40aaaa40027433b74b4a.r2.dev",
      },
    ],
  },
  // External packages for server components
  serverExternalPackages: ['mongodb', 'bcrypt'],

  // Turbopack configuration (Next.js 16+ default)
  turbopack: {},

  webpack: (config, { isServer }) => {
    // Fix for MongoDB driver compatibility
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        dns: false,
        child_process: false,
        tls: false,
        crypto: false,
        stream: false,
        util: false,
        buffer: false,
      };
    }

    return config;
  },
};

export default nextConfig;
