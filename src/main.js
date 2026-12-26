import './style.css'
import './waterEffect.js'
import patoImg from './assets/pato.png'
import logoImg from './assets/logo.png'

import collab1 from './assets/nuujaSeal.gif'
import collab2 from './assets/darknessSeal.gif'
import collab3 from './assets/koroblesSeal.gif'
import collab4 from './assets/CokeSeal.gif'

const baseUrl = import.meta.env.BASE_URL
const homePath = new URL(import.meta.env.BASE_URL, window.location.origin).pathname
const currentPath = window.location.pathname.replace(/\/$/, '') || '/'
const normalizedHomePath = homePath.replace(/\/$/, '') || '/'

const isHome = currentPath === '/' || currentPath === normalizedHomePath || currentPath === `${normalizedHomePath}/index.html`

if (!isHome) {
  await import('./not-found.js')
} else {


  document.querySelector('#app').innerHTML = `
<section id="pato">
  <div class="hero">
    <img src="${logoImg}" class="logo">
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
        <!-- <img src= "${logoImg}" alt=""> 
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
          <img src="${collab1}" alt="">
      </div>
      <div class="card-content">
        <h3>Nuujas</h3>
        <div class="card-stats">Creador de contenido colombiano dedicado principalmente a transmisiones de videojuegos y casuales. Ha participado con nosotros realizando eventos como NuuTerror, KaosLand (junto con KoRobles), Nuuvidad y Próximamente KaosLand 2 (Junto con KoRobles y Darknesshade).</div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${collab2}" alt="">
      </div>
      <div class="card-content">
        <h3>Darknesshade</h3>
        <div class="card-stats">Streamer mexicano inactivo donde subía contenido de Yu-Gi-Oh TCG y videojuegos en general. Actualmente trabaja en PatoCreators y cuenta con nosotros para realizar KaosLand 2 junto con Nuujas y KoRobles.</div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${collab3}" alt="">
      </div>
      <div class="card-content">
        <h3>KoRobles</h3>
        <div class="card-stats">Streamer mexicano inactivo realizando streams de videojuegos variados. Contó con nosotros para realizar KaosLand (Con Nuujas) y KaosLand 2, quien lo realizará junto con Nuujas y Darknesshade.</div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${collab4}" alt="">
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
<img src="${patoImg}" class="base" width="40" height="40">
<span>PatoCreators</span>
</a>

<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-navigation" aria-label="Abrir menú">
<span></span><span></span><span></span>
</button>

<ul class="nav-links" id="site-navigation">
<li><a href="#about">¿Qué hacemos?</a></li>
<!-- <li><a href="#recomendations">Recomendaciones</a></li> -->
<li><a href="#colabs">Colaboradores</a></li>

<li><a href="${baseUrl}download/" class="nav-special">Descarga</a></li>
</ul>

</div>
</nav>
<footer id="footer-site">
<div class="footer-content-l">
<div class="footer-brand">
<img src="${logoImg}" class="base" height="75px" alt="PatoCreators">
<!-- <a class="footer-special" href="${baseUrl}privacy/">Aviso de Privacidad</a>
<a class="footer-special" href="${baseUrl}tos/">Términos de Servicio</a> -->
<a class="footer-special" href="${baseUrl}contact/">Contacto</a>
Esta pagina esta en desarrollo y puede sufrir cambios.
    </div>
    <a class="footer-button" href="https://discord.gg/9EdFnERsxF" target="_blank" rel="noopener noreferrer">Discord</a>
  </div>
</footer>
`

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isExpanded));
    navToggle.setAttribute('aria-label', isExpanded ? 'Abrir menú' : 'Cerrar menú');
    navLinks.classList.toggle('is-open', !isExpanded);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú');
      navLinks.classList.remove('is-open');
    });
  });

  const targetCards = document.querySelectorAll('.card, .member');
  targetCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const intensity = 20;
      const rotateX = (-y * intensity).toFixed(2);
      const rotateY = (x * intensity).toFixed(2);
      card.style.transform = `scale(1.03) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'scale(1) rotateX(0deg) rotateY(0deg)';
    });
  });
}
