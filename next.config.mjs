/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The card never uses Next's image optimiser, and it is the part of Next 14
  // with the most serious known holes, so it is switched off.
  images: { unoptimized: true },
};

export default nextConfig;
