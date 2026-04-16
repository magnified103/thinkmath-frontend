import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'thinkmath-main.s3.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'thinkmath1.s3.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.thinkmath.com.vn',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'lh7-rt.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'encrypted-tbn0.gstatic.com',
      },
      {
        protocol: 'https',
        hostname: 'thumbs.dreamstime.com', // Thêm domain mới vào đây
      },
      {
        protocol: 'https',
        hostname: 'cdn.kona-blue.com',
      },
      {
        protocol: 'https',
        hostname: 'example.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/dashboard',
        destination: '/dashboard/contests',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
