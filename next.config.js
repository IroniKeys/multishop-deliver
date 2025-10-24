/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'multishop-deliver.com'],
  },
  env: {
    API_URL: process.env.API_URL || 'http://localhost:4000',
  },
  experimental: {
    serverActions: true,
  },
}

module.exports = nextConfig
