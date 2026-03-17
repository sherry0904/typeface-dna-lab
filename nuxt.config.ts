// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-03-03',
  srcDir: '.',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Typeface DNA Lab',
      meta: [
        { name: 'description', content: 'An immersive type specimen and font variable explorer.' }
      ],
      link: [
        {
          rel: 'preconnect',
          href: 'https://fonts.googleapis.com'
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Roboto+Flex:wght,wdth,opsz,GRAD,slnt@100..1000,25..151,8..144,-200..150,-10..0&family=Roboto+Mono:wght@400;700&family=Noto+Sans+TC:wght@400..900&display=swap'
        }
      ]
    }
  }
})
