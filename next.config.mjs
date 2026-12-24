/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: "/efficiency", destination: "/refine", permanent: true }];
  },
};

export default nextConfig;
