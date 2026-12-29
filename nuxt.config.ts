import type { JpegOptions, SharpOptions } from 'sharp'
import tailwindcss from '@tailwindcss/vite'
import mkcert from 'vite-plugin-mkcert'
import { getPrerenderSectorIgnoreUrls } from './config/sector-prerender-ignore'
import { getPrerenderCategoryIgnoreUrls } from './config/category-prerender-ignore'
import { getStoryblokPrerenderRoutes, isUnpublishedStoryRoute } from './config/storyblok-prerender-routes'
import { isQueryStringRoute } from './config/query-string-prerender-ignore'
import { getPagesLastModified } from './config/page-last-modified'
import {
  LEGACY_REDIRECTS,
  getLegacyRedirectPrerenderIgnoreUrls,
  getLegacyRedirectRouteRules,
} from './config/legacy-redirects'
import { POSTHOG_CLIENT_CONFIG, POSTHOG_EU_API_HOST } from './app/core/constants/posthog'
import { SHARE_IMAGE_HEIGHT, SHARE_IMAGE_WIDTH } from './app/core/constants/shareImage'

// nuxt-og-image hands these options to sharp().jpeg() as well: full colour resolution (4:4:4), the default 4:2:0 blurs coloured text.
const SHARE_IMAGE_JPEG_OPTIONS: Partial<SharpOptions> & JpegOptions = { quality: 90, chromaSubsampling: '4:4:4' }

// Prerender : ignorer les URLs secteur/catégorie "croisées" (slug d'une langue sur le path d'une autre) pour éviter 404.
const prerenderSectorIgnore = getPrerenderSectorIgnoreUrls()
const prerenderCategoryIgnore = getPrerenderCategoryIgnoreUrls()

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      // Same on every page: icons (browser tab, Google results, iOS home screen, iMessage), browser and Discord colour, X account.
      link: [
        { rel: 'icon', type: 'image/x-icon', sizes: '48x48', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/android-chrome-192x192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png', key: 'apple-touch-icon' },
        { rel: 'manifest', href: '/site.webmanifest', key: 'manifest' },
      ],
      meta: [
        { name: 'theme-color', content: '#ffffff' },
        { name: 'application-name', content: 'Dibodev' },
        { name: 'apple-mobile-web-app-title', content: 'Dibodev' },
        { name: 'author', content: 'Léo Guillaume' },
        { name: 'twitter:site', content: '@dibodev' },
        { name: 'twitter:creator', content: '@dibodev' },
      ],
      script: [
        ...(process.env.NODE_ENV === 'production'
          ? [
              {
                src: 'https://umami.dibodev.fr/script.js',
                defer: true,
                'data-website-id': 'c1e02f13-f416-4059-b69c-e29da1acbcff',
              },
              // The DevLeadHunter receptionist (Sofia), as a client of the module would install it.
              {
                src: 'https://demo.dibodev.fr/ai-assistant.js',
                defer: true,
                'data-slug': 'dibodev',
              },
            ]
          : []),
      ],
    },
  },
  runtimeConfig: {
    githubToken: process.env.REPO_ACCESS_TOKEN || '',
    /** Owner/repo for translations push (e.g. dibodev/dibodev.fr-frontend). */
    githubRepo: process.env.REPO_SLUG || '',
    mailjetApiKey: process.env.MAILJET_API_KEY || '',
    mailjetApiSecret: process.env.MAILJET_API_SECRET || '',
    storyblokDeliveryApiToken: process.env.NUXT_STORYBLOK_DELIVERY_API_TOKEN || '',
    storyblokSpaceId: process.env.NUXT_STORYBLOK_SPACE_ID || '',
    storyblokManagementToken: process.env.NUXT_STORYBLOK_MANAGEMENT_TOKEN || '',
    mistralApiKey: process.env.MISTRAL_API_KEY || '',
    unsplashAccessKey: process.env.NUXT_UNSPLASH_ACCESS_KEY || '',
    dashboardPassword: process.env.DASHBOARD_PASSWORD || '',
    dashboardSessionToken: process.env.DASHBOARD_SESSION_TOKEN || '',
    googleClientId: process.env.GOOGLE_CLIENT_ID || '',
    googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    gscRefreshToken: process.env.GSC_REFRESH_TOKEN || '',
    /** Optionnel : projet GCP pour quota (header x-goog-user-project). Ex: gen-lang-client-0567535137 */
    gscQuotaProjectId: process.env.GSC_QUOTA_PROJECT_ID || '',
    /** Optionnel : JSON du Service Account (string) pour auth server-to-server. Sinon on utilise GSC_REFRESH_TOKEN. */
    gscServiceAccountJson: process.env.GSC_SERVICE_ACCOUNT_JSON || '',
    /** Commit SHA du build (injecté en CI, ex. NUXT_BUILD_COMMIT=${{ github.sha }}). Utilisé pour le statut « En ligne » des traductions. */
    buildCommit: process.env.NUXT_BUILD_COMMIT || '',
    /** URL du site pour récupérer le sitemap (dashboard indexation). */
    indexingSiteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://dibodev.fr',
    /** Optionnel : clé API Google PageSpeed Insights (quota plus élevé). */
    psiApiKey: process.env.PSI_API_KEY || '',
    googlePlacesApiKey: process.env.GOOGLE_PLACES_API_KEY || '',
    public: {
      storyblok: {
        accessToken: process.env.NUXT_PUBLIC_STORYBLOK_ACCESS_TOKEN || '',
      },
    },
  },
  // PostHog (@posthog/nuxt): cookieless, direct ingestion. publicKey comes from env in all envs (the module's server plugin throws on an empty key);
  // the client key is blanked in dev by ~/plugins/00.posthog-config.client so dev traffic stays out of analytics.
  posthogConfig: {
    publicKey: process.env.NUXT_PUBLIC_POSTHOG_KEY || '',
    host: POSTHOG_EU_API_HOST,
    clientConfig: POSTHOG_CLIENT_CONFIG,
  },
  experimental: {
    // Off: when /_nuxt/builds/meta/<build>.json failed to load (Googlebot render, deploy), Nuxt replaced the page with the noindex error page.
    appManifest: false,
  },
  // Cast needed: 'robots' is provided by @nuxtjs/robots and not in core Nuxt routeRules typings
  routeRules: {
    '/dashboard': { robots: false },
    '/dashboard/**': { robots: false },
    '/en/dashboard': { robots: false },
    '/en/dashboard/**': { robots: false },
    '/es/dashboard': { robots: false },
    '/es/dashboard/**': { robots: false },
    ...getLegacyRedirectRouteRules(),
  } as Record<string, object>,
  robots: {
    disallow: ['/dashboard', '/en/dashboard', '/es/dashboard', '/alertes', '/en/alerts', '/es/alertas'],
  },
  sitemap: {
    // Tells Google which pages changed: without a date, it can keep the old version of a page for weeks.
    urls: getPagesLastModified,
    exclude: [
      '/dashboard',
      '/dashboard/**',
      '/en/dashboard',
      '/en/dashboard/**',
      '/es/dashboard',
      '/es/dashboard/**',
      // Landing pages of the alert e-mails: noindex, reached by link only.
      '/alertes/**',
      '/en/alerts/**',
      '/es/alertas/**',
      ...Object.keys(LEGACY_REDIRECTS),
    ],
  },
  hooks: {
    /**
     * Prerenders every published article/project and legacy redirect, so each deploy rewrites their HTML.
     *
     * @param {{ routes: Set<string> }} context - Nuxt prerender context holding the routes to generate.
     * @returns {Promise<void>}
     */
    async 'prerender:routes'(context: { routes: Set<string> }): Promise<void> {
      const storyblokRoutes: string[] = await getStoryblokPrerenderRoutes(
        process.env.NUXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
      )
      for (const route of [...storyblokRoutes, ...Object.keys(LEGACY_REDIRECTS)]) {
        context.routes.add(route)
      }
    },
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,
  css: ['~/assets/css/main.css'],
  devServer: {
    https: true,
  },
  vite: {
    plugins: [mkcert(), tailwindcss()],
  },
  nitro: {
    preset: process.env.NITRO_PRESET || 'node-server',
    // Enable nitro tasks so the drip queue can auto-publish scheduled articles (node-server runtime only).
    experimental: {
      tasks: true,
    },
    scheduledTasks: {
      // Drip queue: publish scheduled articles whose time has come (hourly, at minute 5).
      '5 * * * *': ['articles:process-queue'],
      // Hosting status: read the status pages of the watched providers every five minutes.
      '*/5 * * * *': ['hosting:refresh-status'],
      // Daily recap of the addresses left in the forms: the first run from 8:00 (Paris) sends it, only when there is one.
      '0 * * * *': ['email-captures:daily-digest'],
    },
    output: {
      publicDir: '.output/public',
      serverDir: '.output/server',
    },
    storage: {
      data: {
        driver: 'fs',
        base: './.data/kv',
      },
    },
    prerender: {
      crawlLinks: true,
      ignore: [
        ...prerenderSectorIgnore,
        ...prerenderCategoryIgnore,
        ...getLegacyRedirectPrerenderIgnoreUrls(),
        isUnpublishedStoryRoute,
        isQueryStringRoute,
      ],
    },
    serverAssets: [
      {
        baseName: 'mjml-templates',
        dir: './server/services/mail/mjml/templates',
      },
    ],
  },
  modules: [
    [
      '@storyblok/nuxt',
      {
        accessToken: process.env.NUXT_PUBLIC_STORYBLOK_ACCESS_TOKEN,
        apiOptions: {
          region: 'eu',
        },
        usePlugin: true,
      },
    ],
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
    '@nuxtjs/robots',
    '@nuxtjs/google-fonts',
    '@posthog/nuxt',
    'nuxt-og-image',
  ],
  i18n: {
    locales: [
      { code: 'fr', language: 'fr-FR', file: 'fr.json', iso: 'fr-FR' },
      { code: 'en', language: 'en-US', file: 'en.json', iso: 'en-US' },
      { code: 'es', language: 'es-ES', file: 'es.json', iso: 'es-ES' },
    ],
    defaultLocale: 'fr',
    langDir: 'locales',
    strategy: 'prefix_except_default',
    customRoutes: 'meta',
    // No redirect to the browser language: the en-US renderers of Google and Bing were sent from / to /en.
    detectBrowserLanguage: false,
  },
  /** Utilisé par @nuxtjs/sitemap. Avec i18n strategy !== no_prefix, le sitemap inclut automatiquement les URLs par locale (fr, en, es) et les balises hreflang. */
  site: {
    url: 'https://dibodev.fr',
    name: 'Dibodev',
  },
  // Share images (app/components/OgImage), rendered by Satori during `nuxt generate` only: no image route in production.
  ogImage: {
    zeroRuntime: true,
    fonts: ['Rubik:400', 'Rubik:500', 'Rubik:600'],
    defaults: {
      width: SHARE_IMAGE_WIDTH,
      height: SHARE_IMAGE_HEIGHT,
      extension: 'jpeg',
    },
    sharpOptions: SHARE_IMAGE_JPEG_OPTIONS,
  },
  googleFonts: {
    families: {
      Rubik: {
        wght: [400, 500, 600, 700],
      },
    },
    display: 'swap',
    subsets: ['latin'],
    download: true,
    base64: false,
    inject: true,
    overwriting: true,
    outputDir: 'assets/fonts',
    stylePath: 'assets/css/google-fonts.css',
    fontsDir: 'fonts',
    fontsPath: '../../fonts',
    prefetch: true,
    preconnect: false,
    preload: true,
    useStylesheet: false,
  },
  plugins: [
    '~/plugins/VeeValidate',
    '~/plugins/AgentationVue.client',
    '~/plugins/00.posthog-config.client',
    '~/plugins/posthog-pageview.client',
  ],
})
