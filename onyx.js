const preview = document.querySelector('dialog')
if (preview) {
  for (const card of document.querySelectorAll('.tile')) {
    card.addEventListener('click', () => {
      preview.querySelector('img').src = card.querySelector('img').src
      preview.querySelector('h2').textContent = card.querySelector('strong').textContent
      preview.showModal()
    })
  }
  preview.querySelector('.close').onclick = () => preview.close()
  preview.onclick = event => { if (event.target === preview) preview.close() }
}

const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover:hover)')
for (const surface of document.querySelectorAll('.glass')) {
  surface.onpointermove = event => {
    if (!motion.matches) return
    const box = surface.getBoundingClientRect()
    surface.style.setProperty('--x', event.clientX - box.x + 'px')
    surface.style.setProperty('--y', event.clientY - box.y + 'px')
  }
}
const hero = document.querySelector('.hero')
if (hero) {
  const chromeArt = hero.querySelector('.sculpture img')
  const tilt = (x,y) => {
    chromeArt.style.setProperty('--dx', x * 10 + 'px')
    chromeArt.style.setProperty('--dy', y * 6 + 'px')
    chromeArt.style.setProperty('--tilt', x * 4 + 'deg')
  }
  hero.onpointermove = event => {
    if (!motion.matches) return
    const box = hero.getBoundingClientRect()
    tilt(2 * (event.clientX - box.x) / box.width - 1, 2 * (event.clientY - box.y) / box.height - 1)
  }
  hero.onpointerleave = () => tilt(0,0)
}

// Keep anchor targets clear of both the one-row and two-row headers.
const masthead = document.querySelector('.masthead')
const updateOffset = () => document.documentElement.style.setProperty('--bar-height', masthead.offsetHeight + 'px')
updateOffset()
new ResizeObserver(updateOffset).observe(masthead)

if (hero) {
  const reveal = () => masthead.classList.add('revealed')
  const updateHeader = () => {
    const revealAt = 500
    if (window.scrollY >= revealAt) reveal()
    else if (window.scrollY <= 2) masthead.classList.remove('revealed')
  }
  document.querySelector('.work-link').addEventListener('click', reveal)
  window.addEventListener('scroll', updateHeader, { passive: true })
  window.addEventListener('pageshow', updateHeader)
  updateHeader()
}



