

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook("app:redirected", () => {
    console.log("app:redirected什么时候被调用");
  })
})