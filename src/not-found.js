import './style.css'
import './waterEffect.js'
import logoImg from './assets/logo.png'

const homeUrl = import.meta.env.BASE_URL

document.querySelector('#app').innerHTML = `
  <main class="not-found">
    <a class="not-found-logo" href="${homeUrl}" aria-label="Volver a PatoCreators">
      <img src="${logoImg}" alt="PatoCreators">
    </a>
    <p class="not-found-code">404</p>

    <h1>¿¡Cuack!?</h1>

    <p class="not-found-message">No encontramos esa página. Puede que la dirección esté mal escrita o que la página ya no exista.</p>
    <a class="not-found-home" href="${homeUrl}">Volver al inicio</a>
  </main>
`
