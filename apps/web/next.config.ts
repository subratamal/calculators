import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: [
    '@workspace/ui',
    '@workspace/utils',
    '@workspace/calculator-core',
    '@workspace/backend',
  ],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.clerk.com',
      },
    ],
  },
}

export default nextConfig
