const isDev = process.env.NODE_ENV === 'development'

// Supabase project origin + wildcard so auth, REST, Storage and Realtime (wss)
// are all covered regardless of env var availability at config time.
let supabaseSources = 'https://*.supabase.co wss://*.supabase.co'
try {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabaseUrl = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL)
    supabaseSources += ` ${supabaseUrl.origin} wss://${supabaseUrl.host}`
  }
} catch {}

const cspHeader = [
  "default-src 'self'",
  // Next.js hydration/inline bootstrap scripts require 'unsafe-inline'.
  // React needs 'unsafe-eval' in development only.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ''}`,
  // The storefront uses inline style attributes throughout.
  "style-src 'self' 'unsafe-inline'",
  // Product images are served via next/image ('self') and may be hosted on
  // Supabase Storage or any vendor-provided https URL.
  "img-src 'self' data: blob: https:",
  `connect-src 'self' ${supabaseSources} https://wa.me`,
  "font-src 'self' data:",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "media-src 'self' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  // Storefronts may be embedded on vendor sites over https; block http embeds.
  "frame-ancestors 'self' https:",
  ...(isDev ? [] : ['upgrade-insecure-requests']),
].join('; ')

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Storefront product images can be hosted on Supabase Storage or any
    // vendor-provided https URL, so allow all https remote images.
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
        ],
      },
    ]
  },
};

export default nextConfig;
