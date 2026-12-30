/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Lets a second dev server run beside the main one without clobbering .next
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
