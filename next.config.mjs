/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false, // Disable Dev Indicators
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
