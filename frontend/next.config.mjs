/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow Vinted image domains
    remotePatterns: [
      { protocol: "https", hostname: "*.vinted.net" },
      { protocol: "https", hostname: "*.vinted-services.com" },
      { protocol: "https", hostname: "images.vinted.net" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },
};

export default nextConfig;
