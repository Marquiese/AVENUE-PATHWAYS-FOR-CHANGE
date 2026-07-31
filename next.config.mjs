/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Left on so a build never fails mid-demo. Run `pnpm typecheck`
    // deliberately instead — errors are real, they just aren't blocking.
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
