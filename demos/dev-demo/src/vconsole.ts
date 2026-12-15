// vConsole shows the console, network requests and storage on the page itself, for debugging on phones
// and in wallet in-app browsers. It is enabled in development builds only, loading automatically on
// mobile devices or when the URL has `?vconsole`.
export async function setupVConsole() {
  if (!import.meta.env.DEV) return;

  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const requested = new URLSearchParams(window.location.search).has('vconsole');
  if (!requested && !isMobile) return;

  const { default: VConsole } = await import('vconsole');
  new VConsole();
}
