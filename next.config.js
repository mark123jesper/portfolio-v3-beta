const dev = process.env.NODE_ENV !== 'production'

const withPWA = require('next-pwa')({
  dest: 'public',
  disable: dev,
  // The service worker precached every screenshot in public/ (129 files, most
  // of the site's bytes) on the first visit. Hashed assets still get precached;
  // pictures load from the HTTP cache, where they belong.
  // _headers and _redirects are Cloudflare Pages config, not served assets; precaching
  // them makes the service worker install fail with a 404.
  publicExcludes: [
    '!**/*.jpg',
    '!**/*.jpeg',
    '!**/*.png',
    '!**/*.webp',
    '!**/*.avif',
    '!_headers',
    '!_redirects',
  ],
  cleanupOutdatedCaches: true,
})

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The site is fully static. `next build` writes it to out/ for Cloudflare
  // Pages, which has no Next.js server. Headers now live in public/_headers.
  output: 'export',
  reactStrictMode: true,
  compiler: {
    // keep only error logs in production builds
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },
}

module.exports = withPWA(nextConfig)
