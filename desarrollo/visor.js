for (const galeria of document.querySelectorAll('.pantallas')) {
  const visor = galeria.querySelector('dialog')
  const ampliada = document.createElement('img')
  for (const boton of galeria.querySelectorAll('figure button')) {
    boton.addEventListener('click', () => {
      const original = boton.querySelector('img')
      ampliada.src = original.src
      ampliada.alt = original.alt
      visor.append(ampliada)
      visor.showModal()
      visor.scrollTo(0, 0)
    })
  }
  visor.addEventListener('click', e => {
    if (e.target === visor) visor.close()
  })
}
