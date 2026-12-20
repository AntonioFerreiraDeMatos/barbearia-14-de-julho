import { useEffect, useRef, useState } from 'react'

/**
 * Fase da animação de entrada de um elemento.
 *  - 'shown'  → visível, sem animação (estado do HTML pré-renderizado)
 *  - 'hidden' → escondido na hora (sem transição), esperando entrar na tela
 *  - 'reveal' → entrou na tela: anima até ficar visível
 */
export type RevealPhase = 'shown' | 'hidden' | 'reveal'

/**
 * Animação de entrada que NÃO esconde nada no HTML inicial.
 *
 * Antes, o HTML pré-renderizado saía com `opacity:0` e o conteúdo só aparecia
 * depois que o JavaScript da seção carregava. Agora tudo começa visível; quando
 * o JavaScript assume, só os elementos que ainda estão ABAIXO da tela são
 * escondidos (fora da vista, ninguém percebe) e animam ao chegar.
 * Elementos que já estão na tela ficam como estão.
 *
 * @param bottomMarginPct quanto (em % da altura da tela) o elemento precisa subir antes de animar
 */
export function useRevealPhase<T extends Element = HTMLDivElement>(bottomMarginPct = 12) {
  const ref = useRef<T>(null)
  const [phase, setPhase] = useState<RevealPhase>('shown')

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let first = true
    const io = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false
          // Já aparece na tela (mesmo que só a pontinha) ou está acima dela
          // (ex.: abriu o site em /#contato): não esconde nem anima
          if (entry.boundingClientRect.top < window.innerHeight) {
            io.disconnect()
            return
          }
          setPhase('hidden')
          return
        }
        if (entry.isIntersecting) {
          setPhase('reveal')
          io.disconnect()
        }
      },
      { rootMargin: `0px 0px -${bottomMarginPct}% 0px` },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [bottomMarginPct])

  return [ref, phase] as const
}
