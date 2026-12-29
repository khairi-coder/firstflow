import './style.css'

const menuToggle = document.querySelector('#menu-toggle')
const siteMenu = document.querySelector('#site-menu')

if (menuToggle && siteMenu) {
  menuToggle.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
    menuToggle.setAttribute('aria-expanded', String(!isExpanded))
    menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu')
    siteMenu.classList.toggle('hidden', isExpanded)
    siteMenu.classList.toggle('flex', !isExpanded)
  })

  siteMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.matchMedia('(max-width: 639px)').matches) {
        menuToggle.setAttribute('aria-expanded', 'false')
        menuToggle.setAttribute('aria-label', 'Open navigation menu')
        siteMenu.classList.add('hidden')
        siteMenu.classList.remove('flex')
      }
    })
  })
}
