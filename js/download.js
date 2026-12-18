import"./chunks/modulepreload-polyfill.js";import"./chunks/waterEffect.js";var e=`/PatoCreators-Events/`;document.querySelector(`#app`).innerHTML=`

<div class = "Ldownload">
    <a href="${e}" style="color: var(--accent); text-decoration: none; font-size: 15px; font-family: var(--mono);">
         ← Volver al inicio
    </a>

    <div style="max-width: 800px; margin: 20px 0 40px 0;">
        <h1 style="margin-top: 10px;">PatoLauncher</h1>
        <p style="color: var(--accent)"></p>
        <p style="color: var(--text); font-size: 14px; margin-bottom: 40px;"></p>

        <section style="margin-bottom: 32px;">
           <!-- <h2>cuack cuack cuack cuack cuack</h2>
            <p style="color: var(--text);">cuack cuack cuack...</p> -->
        </section>
    </div>

    <div class="download">

        <div class="card">
            <div class="card-image">
                <img src="" alt="">
            </div>
            <div class="card-content">
                <h3>PatoLauncher Windows x64</h3>
                <p>Descarga del launcher para Windows</p>

                <ul class="Dbutton">
                  <li><a href="/PatoCreators-Events/lchr/Installer.exe" class="boton" download="Installer.exe">Descargar</a></li>
                </ul>

            </div>
        </div>

        <section style="margin-bottom: 32px;">
            <!-- <h2>cuack cuack cuack cuack cuack</h2>
            <p style="color: var(--text);">cuack cuack cuack...</p> -->
        </section>

        <div class="card">
            <div class="card-image">
                <img src="" alt="">
            </div>
            <div class="card-content">
                <h3>PatoLauncher Linux</h3>
                <p>Proximamente...</p>
            </div>
        </div>

    </div>
</div>
`,document.querySelectorAll(`.card`).forEach(e=>{e.addEventListener(`mousemove`,t=>{let n=e.getBoundingClientRect(),r=(t.clientX-n.left)/n.width-.5,i=(-((t.clientY-n.top)/n.height-.5)*20).toFixed(2),a=(r*20).toFixed(2);e.style.transform=`scale(1.03) rotateX(${i}deg) rotateY(${a}deg)`}),e.addEventListener(`mouseleave`,()=>{e.style.transform=`scale(1) rotateX(0deg) rotateY(0deg)`})});