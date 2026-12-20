import type Lenis from 'lenis'

/** Instância global da rolagem suave (null quando o usuário pede menos movimento). */
let lenis: Lenis | null = null

export const setLenis = (instance: Lenis | null) => {
  lenis = instance
}

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function scrollToId(id: string) {
  const el = id === 'inicio' ? document.body : document.getElementById(id)
  if (!el) return
  // O espaço do menu fixo vem do `scroll-margin-top` das seções (index.css), que o Lenis respeita.
  // As seções longe da tela usam altura estimada (content-visibility). Antes de rolar,
  // pedimos ao navegador as alturas reais de todas (classe .cv-off, custo único) para
  // parar exatamente no lugar; o "auto" do contain-intrinsic-size guarda essas alturas.
  const html = document.documentElement
  html.classList.add('cv-off')
  void html.offsetHeight
  const done = () => html.classList.remove('cv-off')

  if (lenis) {
    const target = id === 'inicio' ? 0 : el
    lenis.resize() // a altura da página mudou: atualiza o limite de rolagem do Lenis
    lenis.scrollTo(target, {
      duration: 1.4,
      onComplete: () => lenis?.scrollTo(target, { duration: 0.4, onComplete: done }),
    })
  } else if (id === 'inicio') {
    window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' })
    window.addEventListener('scrollend', done, { once: true })
  } else {
    const behavior: ScrollBehavior = prefersReduced() ? 'auto' : 'smooth'
    el.scrollIntoView({ behavior })
    window.addEventListener(
      'scrollend',
      () => {
        el.scrollIntoView({ behavior: 'auto' })
        done()
      },
      { once: true },
    )
  }
  history.replaceState(null, '', id === 'inicio' ? location.pathname : `#${id}`)
}

export function scrollToTop() {
  scrollToId('inicio')
}

/**
 * Trava/destrava a rolagem (menu mobile e lightbox).
 *
 * Com mouse: Lenis para e o <html> ganha overflow hidden (como antes).
 * No toque (Android/iPhone): `overflow: hidden` no <html> não segura a página de forma
 * confiável no Chrome Android e, ao fechar, a rolagem podia ficar travada ou voltar ao topo.
 * Por isso o <body> vai para `position: fixed` na posição atual e, ao destravar,
 * voltamos exatamente para o mesmo ponto.
 */
let savedY = 0
let touchLocked = false

export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
    document.documentElement.style.overflow = locked ? 'hidden' : ''
    return
  }

  const { body, documentElement: html } = document
  if (locked && !touchLocked) {
    savedY = window.scrollY
    body.style.position = 'fixed'
    body.style.top = `-${savedY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    touchLocked = true
  } else if (!locked && touchLocked) {
    body.style.position = ''
    body.style.top = ''
    body.style.left = ''
    body.style.right = ''
    body.style.width = ''
    touchLocked = false
    html.style.scrollBehavior = 'auto'
    window.scrollTo(0, savedY)
    html.style.scrollBehavior = ''
  }
}
