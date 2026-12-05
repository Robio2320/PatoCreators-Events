import backgroundImg from './assets/bg.jpg'

const preferenceKey = 'patocreators-water-effect'

function loadScript(path) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = `${import.meta.env.BASE_URL}vendor/${path}`
    script.onload = resolve
    script.onerror = () => reject(new Error(`No se pudo cargar ${path}`))
    document.head.append(script)
  })
}

function readPreference() {
  try {
    return window.localStorage.getItem(preferenceKey) === 'enabled'
  } catch {
    return false
  }
}

function savePreference(enabled) {
  try {
    window.localStorage.setItem(preferenceKey, enabled ? 'enabled' : 'disabled')
  } catch {
    // El efecto sigue funcionando en esta página aunque el almacenamiento esté bloqueado.
  }
}

let scriptsPromise
let effectEnabled = false
let isLoading = false
let desiredEnabled = readPreference()

const toggle = document.createElement('button')
toggle.className = 'water-toggle'
toggle.type = 'button'
toggle.innerHTML = '<span aria-hidden="true">💧</span>'
document.body.append(toggle)

function updateToggle(title = '') {
  const label = effectEnabled ? 'Apagar efecto de ondas de agua' : 'Activar efecto de ondas de agua'
  toggle.setAttribute('aria-label', label)
  toggle.setAttribute('aria-pressed', String(effectEnabled))
  toggle.title = title || label
  toggle.classList.toggle('is-active', effectEnabled)
  toggle.disabled = isLoading
}

function destroyEffect() {
  if (!effectEnabled) return

  window.jQuery('body').ripples('destroy')
  effectEnabled = false
}

async function enableEffect({ persist = true } = {}) {
  if (persist) {
    desiredEnabled = true
    savePreference(true)
  }
  if (effectEnabled || isLoading) return

  isLoading = true
  updateToggle('Cargando efecto de agua…')

  try {
    if (!scriptsPromise) {
      scriptsPromise = (async () => {
        await loadScript('jquery.min.js')
        await loadScript('jquery.ripples.js')
      })().catch((error) => {
        scriptsPromise = undefined
        throw error
      })
    }

    await scriptsPromise
    if (!desiredEnabled) return

    window.jQuery('body').ripples({
      resolution: 512,
      dropRadius: 20,
      perturbance: 0.04,
      imageUrl: backgroundImg,
    })
    effectEnabled = true
  } catch (error) {
    console.warn('No se pudo iniciar el efecto de agua WebGL:', error)
    desiredEnabled = false
    savePreference(false)
    updateToggle('Este equipo no pudo iniciar el efecto de agua')
    return
  } finally {
    isLoading = false
    updateToggle()
  }
}

function disableEffect({ persist = true } = {}) {
  desiredEnabled = false
  if (persist) savePreference(false)
  destroyEffect()
  updateToggle()
}

toggle.addEventListener('click', () => {
  if (desiredEnabled || effectEnabled) {
    disableEffect()
  } else {
    enableEffect()
  }
})

window.addEventListener('storage', (event) => {
  if (event.key !== preferenceKey) return

  if (event.newValue === 'enabled') {
    enableEffect({ persist: false })
  } else {
    disableEffect({ persist: false })
  }
})

updateToggle()
if (desiredEnabled) enableEffect({ persist: false })
