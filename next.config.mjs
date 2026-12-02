/** @type {import('next').NextConfig} */
const nextConfig = {
  // Tối ưu import các thư viện lớn (giảm thời gian compile dev và bundle size)
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  // Cho phép truy cập từ mạng LAN (IP máy nội bộ / điện thoại) không bị cảnh báo trong chế độ dev
  allowedDevOrigins: [
    "localhost:3000",
    "127.0.0.1:3000",
    "10.41.107.192:3000",
  ],
};

export default nextConfig;
