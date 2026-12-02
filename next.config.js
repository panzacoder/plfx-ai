/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.fallback = { fs: false, path: false }

    return config
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.convex.cloud', port: '' },
      { protocol: 'https', hostname: 'img.clerk.com', port: '' }
    ]
  }
}

module.exports = nextConfig
