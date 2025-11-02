/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: true,
    serverActionsBodySizeLimit: '16mb',
    serverComponentsExternalPackages: ['@prisma/client', 'bcrypt']
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/admin',
        permanent: true
      }
    ]
  },
  images: {
    domains: [
      'piloteseguro.s3.amazonaws.com',
      'piloteseguro-test.s3.amazonaws.com',
      'localhost'
    ]
  }
}

module.exports = nextConfig
