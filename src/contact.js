import './style.css'
import './waterEffect.js'

const homeUrl = import.meta.env.BASE_URL

document.querySelector('#app').innerHTML = `

<div style="max-width: 800px; margin: 0 auto; padding: 60px 20px;">
    <a href="${homeUrl}" style="color: var(--accent); text-decoration: none; font-size: 15px; font-family: var(--mono);">
        ← Volver al inicio
    </a>

    <h1 style="margin-top: 20px;">Contacto</h1>
    
    <p style="color: var(--text-h); font-size: 14px; margin-bottom: 40px;">Te ofrecemos nuestros contactos de cada área de PatoCreators</p>

    <section style="margin-bottom: 32px;">

        <h2>Correos de contacto</h2>

        <div id="spacer-s"></div>

        <p>Founder & CEO Robio2320 - PatoCreators <a href="mailto:robio2320@patocreators.com" style="color: var(--accent);">robio2320@patocreators.com</a></p>

        <p>Administración - PatoCreators <a href="mailto:administracion@patocreators.com" style="color: var(--accent);">administracion@patocreators.com</a></p>

        <p>Colaboraciones - PatoCreators <a href="mailto:colaboraciones@patocreators.com" style="color: var(--accent);">colaboraciones@patocreators.com</a></p>

        <p>Contacto - PatoCreators <a href="mailto:contacto@patocreators.com" style="color: var(--accent);">contacto@patocreators.com</a></p>

        <p>Eventos - PatoCreators <a href="mailto:eventos@patocreators.com" style="color: var(--accent);">eventos@patocreators.com</a></p>

        <p>Legal - PatoCreators <a href="mailto:legal@patocreators.com" style="color: var(--accent);">legal@patocreators.com</a></p>

        <p>Marketing - PatoCreators <a href="mailto:marketing@patocreators.com" style="color: var(--accent);">marketing@patocreators.com</a></p>

        <p>PatoCreators <a href="mailto:patocreators@patocreators.com" style="color: var(--accent);">patocreators@patocreators.com</a></p>

        <p>Privacidad - PatoCreators <a href="mailto:privacidad@patocreators.com" style="color: var(--accent);">privacidad@patocreators.com</a></p>

        <p>Redes Sociales - PatoCreators <a href="mailto:redes@patocreators.com" style="color: var(--accent);">redes@patocreators.com</a></p>

        <p>Soporte Técnico - PatoCreators <a href="mailto:soporte@patocreators.com" style="color: var(--accent);">soporte@patocreators.com</a></p>

    </section>

    <a href="" style="color: var(--accent); text-decoration: none; font-size: 15px; font-family: var(--mono);">
        ↑ Volver arriba
    </a>

</div>
`
