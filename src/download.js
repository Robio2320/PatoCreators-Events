import './style.css'
import './waterEffect.js'

const homeUrl = import.meta.env.BASE_URL

document.querySelector('#app').innerHTML = `

<div class = "Ldownload">
    <a href="${homeUrl}" style="color: var(--accent); text-decoration: none; font-size: 15px; font-family: var(--mono);">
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
                  <li><a href="${import.meta.env.BASE_URL}lchr/Installer.exe" class="boton" download="Installer.exe">Descargar</a></li>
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
`
const targetCards = document.querySelectorAll('.card');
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
