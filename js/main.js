import"./chunks/waterEffect.js";var e=`/PatoCreators-Events/assets/pato.png`,t=`/PatoCreators-Events/assets/logo.png`,n=`/PatoCreators-Events/assets/nuujaSeal.gif`,r=`/PatoCreators-Events/assets/darknessSeal.gif`,i=`/PatoCreators-Events/assets/koroblesSeal.gif`,a=`/PatoCreators-Events/assets/CokeSeal.gif`;document.querySelector(`#app`).innerHTML=`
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
      <!-- <div class="card-image">
        <!-- <img src= "${t}" alt=""> 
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
</ul>

</div>
</nav>

<footer id="footer-site">
  <div class="footer-content-l">
    <div class="footer-brand">
      <img src="${t}" class="base" height="75px" alt="PatoCreators">
      <a class="footer-tos" href="tos.html">Terms Of Service</a>
     <!-- <a class="footer-contact" href="">Contacto</a> -->
    </div>
    <a class="footer-button" href="https://discord.gg/9EdFnERsxF" target="_blank" rel="noopener noreferrer">Discord</a>
  </div>
</footer>
`;var o=document.querySelector(`.nav-toggle`),s=document.querySelector(`.nav-links`);o.addEventListener(`click`,()=>{let e=o.getAttribute(`aria-expanded`)===`true`;o.setAttribute(`aria-expanded`,String(!e)),o.setAttribute(`aria-label`,e?`Abrir menú`:`Cerrar menú`),s.classList.toggle(`is-open`,!e)}),s.querySelectorAll(`a`).forEach(e=>{e.addEventListener(`click`,()=>{o.setAttribute(`aria-expanded`,`false`),o.setAttribute(`aria-label`,`Abrir menú`),s.classList.remove(`is-open`)})}),document.querySelectorAll(`.card, .member`).forEach(e=>{e.addEventListener(`mousemove`,t=>{let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width-.5,i=(-((t.clientY-n.top)/n.height-.5)*20).toFixed(2),a=(r*20).toFixed(2);e.style.transform=`scale(1.03) rotateX(${i}deg) rotateY(${a}deg)`}),e.addEventListener(`mouseleave`,()=>{e.style.transform=`scale(1) rotateX(0deg) rotateY(0deg)`})});