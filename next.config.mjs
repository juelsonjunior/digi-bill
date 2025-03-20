/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.imgur.com", // Substitua pelo domínio da sua imagem
      },
    ],
  },
};

export default nextConfig;
