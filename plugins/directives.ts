import { highlight } from '~/directives/highlight'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('highlight', highlight)
}) 