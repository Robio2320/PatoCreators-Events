import './style.css'
import patoImg from './assets/pato.png'
import logoImg from './assets/logo.png'

import collab1 from './assets/nuujaSeal.gif'
import collab2 from './assets/darknessSeal.gif'
import collab3 from './assets/koroblesSeal.gif'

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
      <div class="card-image">
        <!-- <img src= "${logoImg}" alt=""> -->
      </div>
      <div class="card-content">
        <h3>Eventos</h3>
        <p>Organización de eventos personalizados en Minecraft con modalidades únicas, plugins propios y configuración avanzada.</p>  
        <div class="card-stats">
          <div class="stat-box"><strong>Grandes</strong><span>+50 usuarios</span></div>
          <div class="stat-box"><strong>Pequeños</strong><span>menos de 50 usuarios</span></div>
          <div class="stat-box"><strong>100+</strong><span>Jugadores</span></div>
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
  <h2> Colaboradores </h2>
  <div class="cards-container">

    <div class="member">
      <div class="card-image">
          <img src="${collab1}" alt="">
      </div>
      <div class="card-content">
        <h3>Nuujas</h3>
        <div class="card-stats">ingresar la descripcion aqui</div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${collab2}" alt="">
      </div>
      <div class="card-content">
        <h3>Darknesshade</h3>
        <div class="card-stats"> ingresar la descripcion aqui </div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${collab3}" alt="">
      </div>
      <div class="card-content">
        <h3>KoRobles</h3>
        <div class="card-stats"> ingresar la descripcion aqui  </div>
      </div>
    </div>

  </div>
</section>

<footer id="footer-site">
  <div class="footer-content-l">
    <img src="${logoImg}" class="base" height="75px">
      <div class="links">
        <ul>
          <a href="https://discord.gg/9EdFnERsxF" target="_blank"> 
            Discord
          </a>
        </ul>
      </div>
  </div>

  <div class="footer-content-r">
      <div class="links">
        <ul>
        </ul>
      </div>
  </div>
</footer>

<nav class="navbar">
  <div class="nav-container">
    <a href="#" class="nav-logo">
      <img src="${patoImg}" class="base" width="40" height="40">
      <span>PatoCreators</span>
    </a>

    <ul class="nav-links">
      <li><a href="#about">¿Qué hacemos?</a></li>
      <!-- <li><a href="#recomendations">Recomendaciones</a></li> -->
      <li><a href="#colabs">Colaboradores</a></li>
      <li><a href="download.html" class="nav-special">Descarga</a></li>
      <li><a href="tos.html" class="nav-special">ToS</a></li>
    </ul>

  </div>
</nav>

`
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
