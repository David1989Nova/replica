// NOVA LUX ORDO · Interacciones básicas: menú, buscador, carruseles, boletín y cookies.

;(() => {
  const menu = document.querySelector("#menu")
  const botonMenu = document.querySelector("[data-abrir-menu]")
  const buscador = document.querySelector(".buscador")
  const cookies = document.querySelector(".cookies")

  // --- Menú ---
  const abrirMenu = (abrir) => {
    menu.dataset.abierto = String(abrir)
    botonMenu.setAttribute("aria-expanded", String(abrir))
    document.body.style.overflow = abrir ? "hidden" : ""
    if (abrir) menu.querySelector("a, button")?.focus()
    else botonMenu.focus()
  }
  botonMenu.addEventListener("click", () => abrirMenu(true))
  menu.querySelector("[data-cerrar-menu]").addEventListener("click", () => abrirMenu(false))
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => abrirMenu(false)))

  // --- Buscador ---
  const abrirBuscador = (abrir) => {
    buscador.dataset.abierto = String(abrir)
    if (abrir) buscador.querySelector("input").focus()
  }
  document
    .querySelector("[data-abrir-buscador]")
    .addEventListener("click", () => abrirBuscador(true))
  buscador
    .querySelector("[data-cerrar-buscador]")
    .addEventListener("click", () => abrirBuscador(false))
  buscador.addEventListener("click", (e) => {
    if (e.target === buscador) abrirBuscador(false)
  })

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return
    if (menu.dataset.abierto === "true") abrirMenu(false)
    if (buscador.dataset.abierto === "true") abrirBuscador(false)
  })

  // --- Carruseles ---
  document.querySelectorAll("[data-carrusel]").forEach((carrusel) => {
    const pista = carrusel.querySelector(".carrusel__pista")
    const mover = (dir) => {
      const tarjeta = pista.firstElementChild
      const paso = tarjeta ? tarjeta.getBoundingClientRect().width + 24 : pista.clientWidth
      pista.scrollBy({ left: dir * paso, behavior: "smooth" })
    }
    carrusel.querySelector("[data-anterior]").addEventListener("click", () => mover(-1))
    carrusel.querySelector("[data-siguiente]").addEventListener("click", () => mover(1))
  })

  // --- Boletín (demostración: sustituir por el envío real) ---
  const boletin = document.querySelector("[data-boletin]")
  boletin?.addEventListener("submit", (e) => {
    if (boletin.getAttribute("action") !== "#") return // ya conectado a un servicio real
    e.preventDefault()
    boletin.querySelector(".formulario__mensaje").textContent = "¡Gracias! Te escribiremos pronto."
    boletin.reset()
  })

  // --- Aviso de cookies ---
  const CLAVE = "nlo-cookies"
  if (!localStorage.getItem(CLAVE)) cookies.dataset.visible = "true"
  cookies.querySelectorAll("[data-cookies]").forEach((b) =>
    b.addEventListener("click", () => {
      localStorage.setItem(CLAVE, b.dataset.cookies)
      cookies.dataset.visible = "false"
    }),
  )

  // --- Año actual en el pie ---
  document
    .querySelectorAll("[data-anio]")
    .forEach((el) => (el.textContent = new Date().getFullYear()))
})()
