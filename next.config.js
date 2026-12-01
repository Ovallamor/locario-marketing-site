/** @type {import('next').NextConfig} */
const nextConfig = {
  agentRules: false, // non generare/modificare AGENTS.md ad ogni avvio di next dev
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'locario.net' },
      { protocol: 'https', hostname: 'app.locario.net' },
    ],
  },
  // Abilita strict mode per React
  reactStrictMode: true,
  // Intestazioni di sicurezza per tutte le pagine (nessuna CSP: potrebbe bloccare script e moduli esistenti)
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
        ],
      },
    ]
  },
  // Consolidamento SEO: pagine cannibalizzate unite sul pillar di settore (audit seo-strategy-silo, sett. 2026)
  async redirects() {
    return [
      {
        source: '/software-prenotazioni-ristorante',
        destination: '/gestionale-prenotazioni-ristorante',
        permanent: true,
      },
      {
        source: '/prenotazioni-online-ristorante',
        destination: '/gestionale-prenotazioni-ristorante',
        permanent: true,
      },
      {
        source: '/agenda-online-parrucchieri',
        destination: '/gestionale-prenotazioni-parrucchieri',
        permanent: true,
      },
      {
        source: '/agenda-online-centro-estetico',
        destination: '/gestionale-prenotazioni-centro-estetico',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
