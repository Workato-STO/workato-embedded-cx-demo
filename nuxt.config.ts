// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: false },
  devServer: {
    port: 8001
  },
  modules: ["@kgierke/nuxt-basic-auth"],
  basicAuth: {
    enabled: Boolean(process.env.USER_NAME && process.env.USER_PASSWORD),
    users: [
      {
        username: process.env.USER_NAME!,
        password: process.env.USER_PASSWORD!,
      },
    ],
  },
  runtimeConfig: {
    public: {
      WK_HOST: process.env.WK_HOST,
    }
  },
  app: {
    head: {
      title: 'IDEA',
      script: [
        {
          src: `${process.env.WK_OEM_CLIENT_SCRIPT_URL}`
        }
      ]
    }
  },
  css: ['bootstrap/dist/css/bootstrap.min.css'],
  ssr: false,
  routeRules: {
    'integration': {
      ssr: false,
    },
    'integration/**': {
      ssr: false
    }
  }
})
