// Only animate a visual overlay. The final value stays in the accessibility tree.
function countUp(section) {
  if (!section || !window.IntersectionObserver || !window.matchMedia) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  if (reduced.matches) return

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    observer.disconnect()
    const numbers = section.querySelectorAll('[data-count]')
    const format = new Intl.NumberFormat('en-IN')
    const start = performance.now()
    function tick(now) {
      const progress = Math.min(1, (now - start) / 1000)
      if (progress >= 1 || reduced.matches) {
        for (const number of numbers) number.textContent = ''
        return
      }
      const fraction = 1 - (1 - progress) ** 3
      for (const number of numbers) {
        const text = format.format(Math.floor(Number(number.dataset.count) * fraction)) + '+'
        if (number.textContent !== text) number.textContent = text
      }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, { threshold: 0.25 })
  observer.observe(section)
}

// Native links and disclosures still work before this module loads.
export function enhance(doc, business, whatsapp) {
  const get = (id) => doc.getElementById(id)
  countUp(get('stats'))
  const menu = get('menu')
  function toggle(open) {
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu')
  }
  menu.hidden = false
  menu.addEventListener('click', () => toggle(menu.getAttribute('aria-expanded') !== 'true'))
  doc.addEventListener('click', (e) => {
    if (!menu.contains(e.target)) toggle(false)
  })
  doc.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      toggle(false)
      menu.focus()
    }
  })
  doc.querySelector('header').addEventListener('focusout', (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) toggle(false)
  })
  const form = get('enquiry')
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const fields = new FormData(form)
      const message = [
        `Hello Majra Nursery, I'm ${fields.get('customer').trim()}.`,
        'Phone: ' + fields.get('phone'),
        'Interested in: ' + fields.get('interest'),
        fields.get('message').trim(),
      ]
        .filter(Boolean)
        .join('\n')
      window.open(whatsapp(message), '_blank', 'noopener,noreferrer')
    })
    form.hidden = false
  }
  const load = get('load')
  if (load) {
    load.hidden = false
    load.addEventListener('click', () => {
      const map = doc.createElement('iframe')
      map.title = 'Location of Majra Nursery'
      map.src = `https://www.google.com/maps?q=${business.latitude},${business.longitude}&z=16&output=embed`
      get('map').replaceChildren(map)
    })
  }
  const dialog = doc.querySelector('dialog')
  if (!dialog) return
  const more = get('more'),
    expand = get('expand')
  more.hidden = true
  expand.hidden = false
  expand.addEventListener('click', () => {
    more.hidden = !more.hidden
    expand.setAttribute('aria-expanded', String(!more.hidden))
    expand.querySelector('span').textContent = more.hidden ? 'View full gallery' : 'Show fewer images'
  })
  const photos = [...doc.querySelectorAll('[data-photo]')]
  let index = 0
  function show(i) {
    index = (i + photos.length) % photos.length
    const link = photos[index]
    const img = new Image()
    img.alt = link.firstElementChild.alt
    img.src = link.href
    get('image').replaceChildren(img)
    dialog.querySelector('figcaption').textContent = `${img.alt} · ${index + 1} / ${photos.length}`
  }
  photos.forEach((link, i) =>
    link.addEventListener('click', (e) => {
      if (!dialog.showModal || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      show(i)
      dialog.showModal()
    }),
  )
  get('prev').onclick = () => show(index - 1)
  get('next').onclick = () => show(index + 1)
  get('close').onclick = () => dialog.close()
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close()
  }
  dialog.onkeydown = (e) => {
    if (e.key === 'ArrowLeft') show(index - 1)
    if (e.key === 'ArrowRight') show(index + 1)
  }
}
