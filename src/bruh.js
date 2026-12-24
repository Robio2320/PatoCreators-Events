import './style.css'
import './waterEffect.js'

const homeUrl = import.meta.env.BASE_URL

document.querySelector('#app').innerHTML = `

<div style="max-width: 800px; margin: 0 auto; padding: 60px 20px;">
    <a href="${homeUrl}" style="color: var(--accent); text-decoration: none; font-size: 15px; font-family: var(--mono);">
        ← Volver al inicio
    </a>

    <h1 style="margin-top: 20px;">Diario de Kruma</h1>
    <p style="color: var(--text); font-size: 14px; margin-bottom: 40px;">Última actualización: Diciembre 2026</p>

    <section style="margin-bottom: 32px;">

        <h2>Viernes, 04/12/2026</h2>
        <p>La pagina ya esta quedando fachera, aun no nos pagan, pero valdra la pena</p>
        <p>Pd. Robio me dijo que agregara esto como easter egg XD</p>

        <div id="spacer-s"></div>

        <h2>Sabado, 05/12/2026</h2>
        <p>11AM: Pedi mi teclado Corne :D</p>
        <p>8PM: Ya enviaron mi Corne Bv</p>

        <div id="spacer-s"></div>

        <h2>Domingo, 06/12/2026</h2>
        <p>Hoy fue mi primer dia tomando un Uber :D</p>
        <p>Nada interesante el resto del dia XD</p>

        <div id="spacer-s"></div>

        <h2>Lunes, 07/12/2026</h2>
        <p>10AM: Mi Corne ya esta a punto de empezar el viaje</p>
        <p>1:22PM: llegue a nivel 100 en osu! Bv</p

        <div id="spacer-s"></div>

        <h2>Miercoles, 23/12/2026</h2>
        <p>10PM: PATOCREATORS POR FIN ESTA EN LINEAAA</p>
        <p>y que chingue su cola robio</p>

        </section>

    <a href="" style="color: var(--accent); text-decoration: none; font-size: 15px; font-family: var(--mono);">
        ↑ Volver arriba
    </a>

</div>
`

