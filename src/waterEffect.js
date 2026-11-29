//import backgroundImg from './assets/underwater.jpg'

function loadScript(path) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${import.meta.env.BASE_URL}vendor/${path}`;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`No se pudo cargar ${path}`));
    document.head.append(script);
  });
}

async function initWaterEffect() {
  await loadScript('jquery.min.js');
  await loadScript('jquery.ripples.js');

  window.jQuery('body').ripples({
    resolution: 512,
    dropRadius: 20,
    perturbance: 0.04,
    // imageUrl: backgroundImg,
  });
}

initWaterEffect().catch((error) => {
  console.warn('No se pudo iniciar el efecto de agua WebGL:', error);
});
