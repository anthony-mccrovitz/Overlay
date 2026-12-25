/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Prevent Next.js file tracing from bundling the local picks output directory
  // into serverless functions. The API reads from pre-built slate_data.json instead.
  // Without this, output/picks/ (260MB+) gets included and busts the 250MB limit.
  experimental: {
    // The root layout reads the feed on every route, including static pages when
    // they revalidate, and tracing only finds it for the dynamic ones.
    outputFileTracingIncludes: {
      "/**": ["./src/data/customer_feed.json"],
    },
    outputFileTracingExcludes: {
      "/api/slate": [
        "../../output/**",
        "../output/**",
        "../../data/**",
        "../../logs/**",
      ],
    },
  },
};

export default nextConfig;
