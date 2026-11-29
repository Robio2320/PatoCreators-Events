import"./chunks/waterEffect.js";var e=`/PatoCreators-Events/assets/pato.png`,t=`/PatoCreators-Events/assets/logo.png`,n=`/PatoCreators-Events/assets/nuujaSeal.gif`,r=`/PatoCreators-Events/assets/darknessSeal.gif`,i=`/PatoCreators-Events/assets/koroblesSeal.gif`;document.querySelector(`#app`).innerHTML=`
<section id="pato">
  <div class="hero">
    <img src="${t}" class="logo">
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
        <!-- <img src= "${t}" alt=""> -->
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
          <img src="${n}" alt="">
      </div>
      <div class="card-content">
        <h3>Nuujas</h3>
        <div class="card-stats">ingresar la descripcion aqui</div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${r}" alt="">
      </div>
      <div class="card-content">
        <h3>Darknesshade</h3>
        <div class="card-stats"> ingresar la descripcion aqui </div>
      </div>
    </div>

    <div class="member">
      <div class="card-image">
          <img src="${i}" alt="">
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
    <img src="${t}" class="base" height="75px" alt="PatoCreators">
    <a class="footer-button" href="https://discord.gg/9EdFnERsxF" target="_blank" rel="noopener noreferrer">Discord</a>
  </div>
</footer>

<nav class="navbar">
  <div class="nav-container">
    <a href="#" class="nav-logo">
      <img src="${e}" class="base" width="40" height="40">
      <span>PatoCreators</span>
    </a>

    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-navigation" aria-label="Abrir menú">
      <span></span><span></span><span></span>
    </button>

    <ul class="nav-links" id="site-navigation">
      <li><a href="#about">¿Qué hacemos?</a></li>
      <!-- <li><a href="#recomendations">Recomendaciones</a></li> -->
      <li><a href="#colabs">Colaboradores</a></li>
      
      <li><a href="download.html" class="nav-special">Descarga</a></li>
      <li><a href="tos.html" class="nav-special">ToS</a></li>
    </ul>

  </div>
</nav>

`;var a=document.querySelector(`.nav-toggle`),o=document.querySelector(`.nav-links`);a.addEventListener(`click`,()=>{let e=a.getAttribute(`aria-expanded`)===`true`;a.setAttribute(`aria-expanded`,String(!e)),a.setAttribute(`aria-label`,e?`Abrir menú`:`Cerrar menú`),o.classList.toggle(`is-open`,!e)}),o.querySelectorAll(`a`).forEach(e=>{e.addEventListener(`click`,()=>{a.setAttribute(`aria-expanded`,`false`),a.setAttribute(`aria-label`,`Abrir menú`),o.classList.remove(`is-open`)})}),document.querySelectorAll(`.card, .member`).forEach(e=>{e.addEventListener(`mousemove`,t=>{let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width-.5,i=(-((t.clientY-n.top)/n.height-.5)*20).toFixed(2),a=(r*20).toFixed(2);e.style.transform=`scale(1.03) rotateX(${i}deg) rotateY(${a}deg)`}),e.addEventListener(`mouseleave`,()=>{e.style.transform=`scale(1) rotateX(0deg) rotateY(0deg)`})});