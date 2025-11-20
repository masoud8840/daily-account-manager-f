export default defineNuxtPlugin((nuxtApp) => {
  const baseUrl = useRuntimeConfig().public.BASE_URL;
  nuxtApp.provide("baseUrl", baseUrl);
});
