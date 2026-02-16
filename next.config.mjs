/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    // Remotion requires specific webpack configuration
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      path: false,
    };

    return config;
  },

  // Ensure correct module resolution for Remotion packages
  transpilePackages: ['remotion', '@remotion/player'],
};

export default nextConfig;
