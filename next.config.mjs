/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Storefront product images can be hosted on Supabase Storage or any
    // vendor-provided https URL, so allow all https remote images.
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
  },
};

export default nextConfig;
