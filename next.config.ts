import type { NextConfig } from "next";

const nextConfig = {
  images: {
    // For OAuth provider images
    domains: ['lh3.googleusercontent.com', 'avatars.githubusercontent.com'],
    // Local images from /public don't need domain configuration
    // They're served directly by Next.js
  },
};

export default nextConfig;
