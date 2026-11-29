/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  async redirects() {
    return [
      {
        source: "/freelancing",
        destination: "/courses/ai-freelancing",
        permanent: true,
      },
      {
        source: "/signup",
        destination: "/admission",
        permanent: true,
      },
      {
        source: "/academy",
        destination: "https://academy.pakish.org",
        permanent: true,
      },
      {
        source: "/academy/:path*",
        destination: "https://academy.pakish.org/:path*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/favicon.ico",
        destination: "/favicon-48x48.svg",
      },
      // Markdown twins for AI agents (see lib/agents/markdown.ts)
      { source: "/index.md", destination: "/md" },
      { source: "/sitemap.md", destination: "/md/sitemap" },
      { source: "/courses.md", destination: "/md/courses" },
      { source: "/course-fees.md", destination: "/md/course-fees" },
      { source: "/ai-agents.md", destination: "/md/ai-agents" },
      { source: "/courses/:slug.md", destination: "/md/courses/:slug" },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "github.com",
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com",
      },
    ],
  },
};

export default nextConfig;
