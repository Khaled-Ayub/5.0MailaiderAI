/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configure images
  images: {
    domains: [],
  },
  // Configure redirects if needed
  async redirects() {
    return [];
  },
  // Configure headers if needed
  async headers() {
    return [];
  },
};

module.exports = nextConfig;
