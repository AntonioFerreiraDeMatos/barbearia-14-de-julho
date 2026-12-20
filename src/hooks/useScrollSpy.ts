import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Item do menu ativo conforme a rolagem.
 *
 * - Procura as seções a cada rolagem (não só na montagem): as seções abaixo da
 *   dobra carregam depois (hidratação preguiçosa / lazy), então guardar os
 *   elementos uma única vez deixava o menu preso em "Início".
 * - `select(id)`: marca o item na hora do clique e ignora a rolagem animada até
 *   ela terminar, para a "pílula" deslizar direto ao destino sem piscar no caminho.
 */
export function useScrollSpy(ids: string[]) {
  const [active, setActive] = useState(ids[0])
  const lockUntil = useRef(0)
  const key = ids.join('|')

  useEffect(() => {
    const list = key.split('|')
    let raf = 0

    const update = () => {
      raf = 0
      if (performance.now() < lockUntil.current) return
      const line = window.innerHeight * 0.4
      // Fim da página: a última seção pode ser curta demais para cruzar a linha
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = list[0]
      if (atBottom) {
        current = list[list.length - 1]
      } else {
        for (const id of list) {
          const el = document.getElementById(id)
          if (el && el.getBoundingClientRect().top <= line) current = id
        }
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [key])

  const select = useCallback((id: string) => {
    lockUntil.current = performance.now() + 2000 // duração da rolagem suave (1,4 s + ajuste final)
    setActive(id)
    // Destrava e confere a posição real assim que a rolagem acabar
    window.setTimeout(() => {
      lockUntil.current = 0
      window.dispatchEvent(new Event('scroll'))
    }, 2050)
  }, [])

  return { active, select }
}
