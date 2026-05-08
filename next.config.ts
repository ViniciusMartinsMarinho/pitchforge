import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Playwright não funciona em modo serverless edge — força Node.js runtime
  serverExternalPackages: ['playwright', '@playwright/browser-chromium'],
  // Permite imagens de qualquer domínio (favicons)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
