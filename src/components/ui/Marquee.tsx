import { site } from '@/data/site'

function Row({ outline = false }: { outline?: boolean }) {
  const items = [...site.marquee, ...site.marquee]
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((word, i) => (
        <span key={i} className="flex items-center gap-8">
          <span
            className={
              outline
                ? 'font-display text-4xl tracking-wider text-transparent [-webkit-text-stroke:1px_rgb(252_200_12/0.55)] sm:text-5xl'
                : 'font-display text-4xl tracking-wider text-ink sm:text-5xl'
            }
          >
            {word}
          </span>
          {/* Tesoura em CSS (máscara): 1 elemento em vez de um <svg> com 5 nós — são 64 por página */}
          <span className={outline ? 'icon-scissors size-6 text-brand/50' : 'icon-scissors size-6 text-ink/70'} />
        </span>
      ))}
    </div>
  )
}

/**
 * Duas faixas deslizantes cruzadas: CORTE • BARBA • BARBOTERAPIA • INFANTIL ...
 * content-visibility (cv-marquee): fora da tela o navegador para de pintar e animar as faixas.
 */
export function Marquee() {
  return (
    <div aria-hidden="true" className="cv-marquee relative isolate overflow-hidden py-14 sm:py-20">
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.5deg] border-y border-brand/20 bg-ink-2 py-3">
        <div className="flex w-max animate-marquee-reverse">
          <Row outline />
          <Row outline />
        </div>
      </div>
      <div className="relative inset-x-[-5%] w-[110%] -rotate-[2deg] bg-gradient-to-r from-neon via-brand to-amber py-3 shadow-[0_0_60px_-10px_rgb(252_200_12/0.6)]">
        <div className="flex w-max animate-marquee">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  )
}
