/** @type {import('next').NextConfig} */
const nextConfig = {
  // WebP only: AVIF is smaller but takes seconds per photo to create on your own computer
  images: { formats: ["image/webp"] },
};
export default nextConfig;