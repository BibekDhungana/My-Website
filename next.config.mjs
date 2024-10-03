/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.module.rules.push({
      test: /\.pdf$/, // This handles .pdf files
      use: "file-loader",
    });

    return config;
  },
};

export default nextConfig;
