/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The site reads the notes and its settings from disk at runtime. On Vercel a serverless function
  // only contains the files Next can trace, so these folders are listed explicitly.
  outputFileTracingIncludes: {
    "/*": ["./content/**/*", "./config/**/*"],
    "/**/*": ["./content/**/*", "./config/**/*"],
  },
  // public/ is served from the CDN: keep the (heavy) images out of the serverless functions.
  outputFileTracingExcludes: {
    "/*": ["./public/**/*"],
    "/**/*": ["./public/**/*"],
  },
};

export default nextConfig;
