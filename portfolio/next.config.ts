import type { NextConfig } from "next";

const nextConfig: NextConfig = {
images: {
    domains: ["github.com", "d3njjcbhbojbot.cloudfront.net", "media.licdn.com"],
    remotePatterns: [new URL("https://github.com",), new URL("https://d3njjcbhbojbot.cloudfront.net",), new URL("https://media.licdn.com",)],
},
};

export default nextConfig;
