// vConsole shows the console, network requests and storage on the page itself, for debugging on phones
// and in wallet in-app browsers. It loads on the dev server when the page is opened on a mobile device,
// or on any build when the URL has `?vconsole`.
export async function setupVConsole() {
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  const requested = new URLSearchParams(window.location.search).has('vconsole');
  if (!requested && !(import.meta.env.DEV && isMobile)) return;

  const { default: VConsole } = await import('vconsole');
  new VConsole();
}
