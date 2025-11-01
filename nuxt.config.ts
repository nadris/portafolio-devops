// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  nitro: {
    preset: 'node-server'
  },
  
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      title: 'DevOps Portfolio',
      meta: [
        { name: 'description', content: 'Portfolio de DevOps Engineer especializado en Azure y OpenShift' }
      ]
    }
  },
  
  css: [],
  
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: ''
        }
      }
    }
  }
})
