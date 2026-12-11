const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["js/chunks/not-found.js","js/chunks/not-found2.js","js/chunks/waterEffect.js","css/waterEffect.css","js/chunks/logo.js"])))=>i.map(i=>d[i]);
import"./chunks/modulepreload-polyfill.js";import"./chunks/waterEffect.js";import{t as e}from"./chunks/logo.js";var t=`/PatoCreators-Events/assets/pato.png`,n=`/PatoCreators-Events/assets/nuujaSeal.gif`,r=`/PatoCreators-Events/assets/darknessSeal.gif`,i=`/PatoCreators-Events/assets/koroblesSeal.gif`,a=`/PatoCreators-Events/assets/CokeSeal.gif`,o=`modulepreload`,s=function(e){return`/PatoCreators-Events/`+e},c={},l={},u=function(e){return e.pathname.endsWith(`.css`)},d=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},f=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function f(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function p(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=f(t.map(t=>{t=s(t,n);let r=p(t),i=u(r);return d(c,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?l[r.href]:void 0;if(!n&&t.has(r.href))return;let s=document.createElement(`link`);if(s.rel=i?`stylesheet`:o,i||(s.as=`script`),s.crossOrigin=``,s.href=r.href,a&&s.setAttribute(`nonce`,a),n&&delete l[r.href],n?.isConnected?n.replaceWith(s):document.head.appendChild(s),i)return new Promise((e,t)=>{let n=i=>{s.removeEventListener(`load`,n),s.removeEventListener(`error`,n),i.type===`error`?(l[r.href]=s,t(Error(`Unable to preload CSS for ${r}`))):e(i)};s.addEventListener(`load`,n),s.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},p=`/PatoCreators-Events/`,m=new URL(`/PatoCreators-Events/`,window.location.origin).pathname,h=window.location.pathname.replace(/\/$/,``)||`/`,g=m.replace(/\/$/,``)||`/`;if(h!==`/`&&h!==g&&h!==`${g}/index.html`)await f(()=>import(`./chunks/not-found.js`),__vite__mapDeps([0,1,2,3,4]));else{document.querySelector(`#app`).innerHTML=`
<section id="pato">
  <div class="hero">
    <img src="${e}" class="logo">
  </div>

  <div>
  <!--  <h1>PatoCreators</h1> -->
  </div>

</section>

<section id="about">
  <h2>¿Qué hacemos?</h2>
  <div class="cards-container">
    <div class="card">
      <!-- <div class="card-image">
        <!-- <img src= "${e}" alt=""> 
      </div> -->
      <div class="card-content">
        <h3>Eventos</h3>
        <p>Organización de eventos personalizados en Minecraft con modalidades únicas, plugins propios y configuración avanzada.</p>  
        <div class="card-stats">

          <div class="stat-box">
            <strong>Nuuterror (Octubre 2024)</strong>
            <span>Los jugadores fueron encerrados en una cápsula blanca, estos escaparían sin saber que en el exterior, entidades peligrosas se encontraban con el objetivo de eliminarlos, a manos de Nuukhar.</span>
          </div>

          <div class="stat-box">
            <strong>KaosLand (Febrero 2025)</strong>
            <span>Un ser poderoso en búsqueda de un objeto, descubre a una civilización que le estorba, modifica el mundo para complicarles las cosas y quitarlos del camino.</span>
          </div>

          <div class="stat-box">
            <strong>Nuuvidad (Diciembre 2025)</strong>
            <span>Era una navidad cualquiera, espera, el Cringe ha robado todos los regalos y el espíritu navideño!? Rápido jugadores, recuperen la navidad!</span>
          </div>

          <div class="stat-box">
            <strong>Bingo (Marzo 2026)</strong>
            <span>Una competencia entre jugadores, recibieron una tabla y tenían que trabajar en equipos para recolectar la mayor cantidad de puntos.</span>
          </div>

          <div class="stat-box"><strong>Mortal Fall (Septiembre 2026)</strong><span>Los jugadores fueron sometidos a jugar un juego de plataformas, las cuales se caían aleatoriamente y cada ronda introducía una dificultad.</span></div>
          
          <div class="stat-box"><strong>KaosLand 2</strong><span>Proximamente</span></div>
          
        </div>
      </div>
    </div>
  </div>
</section>

<!-- <section id="recomendations">
  <h2>Recomendaciones</h2>
  <div class="cards-container">

      <div class="card">
        <div class="card-image">
        <img src="./src/assets/lumeservers.webp" alt="">
      </div>

      <div class="card-content">
        <h3>LumeServers</h3>
        <p>Recomendamos LumeServers para hostear tus servidores y herramientas para Minecraft, utilizando el código PATO para reclamar un 10% de descuento</p> 

        <ul class="links">
          <li><a class="boton" href="https://lumeservers.com/?ref=PATOCREATORS" target="_blank">Compra ya!</a></li>
          <li><a class="boton"  href="https://lumeservers.com/en/partners/patocreators" target="_blank">Nuestras recomendaciones</a></li>
        </ul>

      </div>
    </div>
</section> -->

<section id="colabs">
  <h2>Colaboradores</h2>
  <div class="cards-container">

    <div class="member">
      <div class="card-image">
          <img src="${n}" alt="">
      </div>
      <div class="card-content">
        <h3>Nuujas</h3>
        <div class="card-stats">Creador de contenido colombiano dedicado principalmente a transmisiones de videojuegos y casuales. Ha participado con nosotros realizando eventos como NuuTerror, KaosLand (junto con KoRobles), Nuuvidad y Próximamente KaosLand 2 (Junto con KoRobles y Darknesshade).</div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${r}" alt="">
      </div>
      <div class="card-content">
        <h3>Darknesshade</h3>
        <div class="card-stats">Streamer mexicano inactivo donde subía contenido de Yu-Gi-Oh TCG y videojuegos en general. Actualmente trabaja en PatoCreators y cuenta con nosotros para realizar KaosLand 2 junto con Nuujas y KoRobles.</div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${i}" alt="">
      </div>
      <div class="card-content">
        <h3>KoRobles</h3>
        <div class="card-stats">Streamer mexicano inactivo realizando streams de videojuegos variados. Contó con nosotros para realizar KaosLand (Con Nuujas) y KaosLand 2, quien lo realizará junto con Nuujas y Darknesshade.</div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${a}" alt="">
      </div>
      <div class="card-content">
        <h3>Coke</h3>
        <div class="card-stats">Futuro creador de contenido peruano, desconocemos el tipo de contenido que quiere realizar. Cuenta con nosotros para realizar un evento en un futuro sin un nombre actualmente.</div>
      </div>
    </div>

  </div>
</section>

<nav class="navbar">
<div class="nav-container">
<a href="#" class="nav-logo">
<img src="${t}" class="base" width="40" height="40">
<span>PatoCreators</span>
</a>

<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-navigation" aria-label="Abrir menú">
<span></span><span></span><span></span>
</button>

<ul class="nav-links" id="site-navigation">
<li><a href="#about">¿Qué hacemos?</a></li>
<!-- <li><a href="#recomendations">Recomendaciones</a></li> -->
<li><a href="#colabs">Colaboradores</a></li>

<li><a href="${p}download/" class="nav-special">Descarga</a></li>
</ul>

</div>
</nav>
<footer id="footer-site">
<div class="footer-content-l">
<div class="footer-brand">
<img src="${e}" class="base" height="75px" alt="PatoCreators">
<!-- <a class="footer-special" href="${p}privacy/">Aviso de Privacidad</a>
<a class="footer-special" href="${p}tos/">Términos de Servicio</a>
<a class="footer-special" href="${p}contact/">Contacto</a> -->
Esta pagina esta en desarrollo y puede sufrir cambios
    </div>
    <a class="footer-button" href="https://discord.gg/9EdFnERsxF" target="_blank" rel="noopener noreferrer">Discord</a>
  </div>
</footer>
`;let o=document.querySelector(`.nav-toggle`),s=document.querySelector(`.nav-links`);o.addEventListener(`click`,()=>{let e=o.getAttribute(`aria-expanded`)===`true`;o.setAttribute(`aria-expanded`,String(!e)),o.setAttribute(`aria-label`,e?`Abrir menú`:`Cerrar menú`),s.classList.toggle(`is-open`,!e)}),s.querySelectorAll(`a`).forEach(e=>{e.addEventListener(`click`,()=>{o.setAttribute(`aria-expanded`,`false`),o.setAttribute(`aria-label`,`Abrir menú`),s.classList.remove(`is-open`)})}),document.querySelectorAll(`.card, .member`).forEach(e=>{e.addEventListener(`mousemove`,t=>{let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width-.5,i=(-((t.clientY-n.top)/n.height-.5)*20).toFixed(2),a=(r*20).toFixed(2);e.style.transform=`scale(1.03) rotateX(${i}deg) rotateY(${a}deg)`}),e.addEventListener(`mouseleave`,()=>{e.style.transform=`scale(1) rotateX(0deg) rotateY(0deg)`})})}