/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'vlibe.ed572dd6eee07bf0fe307630be94c911.r2.cloudflarestorage.com',
        pathname: '/vlibe-storage/**',
      },
    ],
  },
};

module.exports = nextConfig;
