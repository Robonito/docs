/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/docs", destination: "/docs/quick-tour", permanent: false },
      {
        source: "/docs/environment-manager/license-check",
        destination: "/docs/organization/billing",
        permanent: false,
      },
      {
        source: "/docs/variables/random-values",
        destination: "/docs/variables/fake-data-generation",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
