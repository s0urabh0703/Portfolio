
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

const vercelConfig = JSON.parse(
  readFileSync(
    new URL('./vercel.json', import.meta.url),
    'utf8'
  )
);

const securityHeaders = Object.fromEntries(
  vercelConfig.headers
    .filter((rule) => rule.source === '/(.*)')
    .flatMap((rule) => rule.headers)
    .map(({ key, value }) => [key, value])
);

export default defineConfig({
  plugins: [react()],

  // Development server security
  server: {
    host: '127.0.0.1',
    cors: false,
    port: 5173,
    strictPort: true,

    fs: {
      strict: true,
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem}',
        '**/.git/**',
        '**/.npmrc',
        '**/*.key',
        '**/*.p12',
        '**/*.pfx',
        '**/*.jks',
        '**/*.keystore',
        '**/secrets/**',
        '**/credentials.json',
        '**/service-account*.json',
      ],
    },
  },

  // Production preview security
  preview: {
    host: '127.0.0.1',
    cors: false,
    port: 4173,
    strictPort: true,
    headers: securityHeaders,
  },

  // Production build security
  build: {
    sourcemap: false,
  },
});
