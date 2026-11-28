/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  async redirects() {
    return [{ source: '/buy-laptops', destination: '/shop/refurbished-laptops', permanent: true }];
  },
  images: { formats: ['image/avif', 'image/webp'] },
};
export default nextConfig;
