import { existsSync } from "node:fs";

// tools/minify-assets.mjs writes minified kit copies here before each build.
const MINIFIED = existsSync("public/assets-min");

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'lh4.googleusercontent.com',
      'lh6.googleusercontent.com',
      'lh5.googleusercontent.com',
      'lh6.googleusercontent.com',
      'lh3.googleusercontent.com',
      'img.youtube.com',
      'images.unsplash.com',
    ],
  },
  poweredByHeader: false,
  async rewrites() {
    if (!MINIFIED) return [];
    return {
      beforeFiles: [{ source: "/assets/:path(.*\\.(?:css|js))", destination: "/assets-min/:path" }],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
};


export default nextConfig;
