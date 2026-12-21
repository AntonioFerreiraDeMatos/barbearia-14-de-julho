import { ArrowRight, CalendarCheck } from 'lucide-react'
import { m, useScroll, useTransform } from 'motion/react'
import { useRef, type CSSProperties } from 'react'
import { Hero3D } from '@/components/three/Hero3D'
import { ButtonLink } from '@/components/ui/Button'
import { GoogleIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { Stars } from '@/components/ui/Misc'
import { OpenBadge } from '@/components/ui/OpenBadge'
import { SmartImage } from '@/components/ui/SmartImage'
import { site } from '@/data/site'
import { useDesktopFx } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { getImage, getVideo } from '@/utils/images'
import { scrollToId } from '@/utils/scroll'
import { whatsappLink } from '@/utils/whatsapp'

/**
 * As animações de entrada do topo são em CSS (classes intro-*, em index.css):
 * começam junto com o HTML pré-renderizado, sem esperar o JavaScript,
 * e esperam o loader de entrada terminar (variável --intro).
 */
const d = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties

export function Hero() {
  const reduce = useReducedMotion()
  // Parallax/zoom do topo só em computador; no celular ficam parados (scroll mais leve)
  const fx = useDesktopFx()
  const still = reduce || !fx
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // O texto SOBE um pouco ao rolar (se descesse, entraria por baixo da faixa de destaques e seria cortado)
  const contentY = useTransform(scrollYProgress, [0, 1], [0, still ? 0 : -60])
  const contentOpacity = useTransform(scrollYProgress, [0.1, 0.9], [1, still ? 1 : 0.2])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, still ? 1 : 1.15])

  const heroImage = getImage('hero/hero-horizontal') ? 'hero/hero-horizontal' : null
  const heroVideo = getVideo('hero/hero')
  const words = site.slogan.split(' ')

  return (
    <section
      id="inicio"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-20 sm:pt-28 lg:pt-24"
    >
      {/* ---------- Fundo ---------- */}
      <m.div aria-hidden="true" className="absolute inset-0 -z-10" style={{ scale: bgScale }}>
        {heroVideo && !reduce ? (
          <video
            className="absolute inset-0 h-full w-full object-cover opacity-35"
            src={heroVideo}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={heroImage ? getImage(heroImage)?.src : undefined}
          />
        ) : heroImage ? (
          <SmartImage image={heroImage} alt="" fill priority sizes="100vw" imgClassName="opacity-80" />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/35 via-ink/50 to-ink" />
        <div className="absolute inset-0 bg-grid mask-radial opacity-70" />
        <div className="absolute -right-40 -top-40 size-[680px] rounded-full bg-[radial-gradient(circle,rgb(252_200_12/0.22),transparent_65%)]" />
        <div className="absolute -bottom-60 -left-40 size-[560px] rounded-full bg-[radial-gradient(circle,rgb(252_200_12/0.07),transparent_65%)]" />
        <div className="scanlines absolute inset-0 opacity-60" />
      </m.div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4 lg:px-8">
        {/* ---------- Texto ---------- */}
        <m.div style={{ y: contentY, opacity: contentOpacity }} className="relative z-10 order-2 lg:order-1">
          <div className="intro-fade" style={d(0)}>
            <OpenBadge />
          </div>

          <h1 id="hero-title" className="mt-4 sm:mt-6">
            <span
              className="intro-fade block text-xs font-bold uppercase tracking-[0.28em] text-brand sm:text-base sm:tracking-[0.35em]"
              style={d(0.05)}
            >
              {site.name} · {site.address.city}-{site.address.state}
            </span>
            <span className="mt-3 block font-display text-[3.1rem] leading-[0.9] tracking-wide text-paper sm:text-7xl xl:text-[7.25rem]">
              {words.map((w, i) => (
                <span key={i}>
                  <span
                    className={i === words.length - 1 ? 'intro-word text-gradient glow-text' : 'intro-word'}
                    style={d(0.12 + i * 0.09)}
                  >
                    {w}
                  </span>
                  {i < words.length - 1 && ' '}
                </span>
              ))}
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted sm:mt-6 sm:text-lg">
            Barbearia no {site.address.neighborhood}, em {site.address.city}-{site.address.state}. Oferecemos um
            atendimento de excelência em um ambiente familiar, acolhedor e confortável, pensado para cuidar do seu
            visual e do seu estilo, elevar a sua autoestima e proporcionar uma experiência única.
          </p>

          <div className="intro-fade mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap" style={d(0.35)}>
            <ButtonLink
              href={site.contact.bookingUrl}
              external
              size="lg"
              magnetic
              icon={<CalendarCheck />}
              iconRight={<ArrowRight />}
            >
              Agendar online
            </ButtonLink>
            <ButtonLink
              href={whatsappLink()}
              external
              size="lg"
              variant="glass"
              magnetic
              icon={<WhatsAppIcon className="text-whats" />}
            >
              Chamar no WhatsApp
            </ButtonLink>
          </div>

          <div className="intro-fade mt-8 flex flex-wrap items-center gap-x-6 gap-y-3" style={d(0.45)}>
            <a
              href={site.maps.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 transition hover:border-brand/50"
            >
              <GoogleIcon size={22} />
              <span className="flex flex-col">
                <span className="flex items-center gap-2">
                  <strong className="font-display text-2xl leading-none tracking-wide text-paper">
                    {site.rating.value.toFixed(1).replace('.', ',')}
                  </strong>
                  <Stars />
                </span>
                <span className="text-xs text-muted group-hover:text-paper">
                  {site.rating.count} avaliações no Google
                </span>
              </span>
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <p className="font-display text-2xl tracking-wide text-brand/90 glow-text">“{site.tagline}”</p>
          </div>
        </m.div>

        {/* ---------- 3D ---------- */}
        <div className="intro-zoom relative order-1 lg:order-2" style={d(0)}>
          <Hero3D className="mx-auto aspect-[16/11] w-full max-w-[640px] lg:aspect-square" />
        </div>
      </div>

      {/* Indicador de rolagem */}
      <a
        href="#servicos"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('servicos')
        }}
        // Só em telas altas: em notebooks de tela baixa o texto do topo chega até o rodapé e o indicador ficaria por cima
        className="intro-fade absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-bold uppercase tracking-[0.3em] text-muted transition-colors hover:text-brand [@media(min-width:1024px)_and_(min-height:940px)]:flex"
        style={d(0.7)}
      >
        <span className="relative flex h-10 w-6 justify-center rounded-full border border-white/25">
          <span className="mt-2 h-2 w-1 animate-bounce rounded-full bg-brand" />
        </span>
        Role<span className="sr-only"> para os serviços</span>
      </a>
    </section>
  )
}
