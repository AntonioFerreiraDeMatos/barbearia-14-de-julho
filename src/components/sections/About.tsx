import { User } from 'lucide-react'
import { m, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Counter } from '@/components/ui/Counter'
import { DataIcon, InstagramIcon } from '@/components/ui/Icons'
import { Reveal, Stagger } from '@/components/ui/Reveal'
import { staggerChild } from '@/components/ui/variants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SmartImage } from '@/components/ui/SmartImage'
import { site } from '@/data/site'
import { useDesktopFx } from '@/hooks/useMediaQuery'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { altFor } from '@/utils/images'

export function About() {
  const ref = useRef<HTMLElement>(null)
  // Parallax ligado à rolagem só em computador: no celular ele recalcula a cada quadro do scroll
  const reduce = useReducedMotion()
  const fx = useDesktopFx()
  const still = reduce || !fx
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [still ? 0 : 50, still ? 0 : -50])
  const bigY = useTransform(scrollYProgress, [0, 1], [still ? 0 : 120, still ? 0 : -120])

  const stats = [
    { value: site.rating.value, decimals: 1, label: 'nota no Google' },
    { value: site.rating.count, label: 'avaliações' },
    { value: 2000, prefix: '+', label: 'seguidores' },
  ]

  return (
    <section id="sobre" ref={ref} aria-labelledby="sobre-title" className="relative overflow-hidden py-24 sm:py-32">
      <m.span
        aria-hidden="true"
        style={{ y: bigY }}
        className="text-outline pointer-events-none absolute -left-6 top-10 select-none font-display text-[22vw] leading-none opacity-50"
      >
        GEORGE
      </m.span>

      <div className="mx-auto grid max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        {/* Foto do George */}
        <div className="relative mx-auto w-full max-w-md">
          <m.div style={{ y: imgY }} className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2.4rem] bg-gradient-to-br from-neon via-brand/40 to-transparent opacity-70 blur-[2px]"
            />
            <div className="neon-border relative rounded-[2.2rem] bg-ink p-1.5">
              <SmartImage
                image="equipe/george"
                alt={altFor('equipe/george', `${site.owner.name}, fundador da ${site.name}`)}
                ratio="4/5"
                sizes="(min-width: 1024px) 440px, 90vw"
                className="rounded-[2rem]"
                icon={User}
              />
            </div>
          </m.div>
          <Reveal delay={0.2} x={-20} className="absolute -bottom-6 -right-2 sm:-right-8">
            <a
              href={site.owner.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex items-center gap-3 rounded-2xl px-5 py-4 shadow-2xl transition hover:border-brand/50"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-brand text-ink">
                <InstagramIcon size={22} />
              </span>
              <span>
                <strong className="block font-display text-2xl leading-none tracking-wide text-paper">
                  {site.owner.name}
                </strong>
                <span className="text-xs text-muted group-hover:text-neon">
                  {site.owner.role} · {site.owner.instagramHandle}
                </span>
              </span>
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </Reveal>
        </div>

        {/* Texto */}
        <div>
          <SectionHeading
            id="sobre-title"
            align="left"
            eyebrow={site.about.eyebrow}
            title={
              <>
                Feita com cuidado, do primeiro ao <em>último detalhe</em>
              </>
            }
          />
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
              {site.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Stagger className="mt-10 grid gap-4 sm:grid-cols-3">
            {site.about.values.map((v) => (
              <m.div
                key={v.title}
                variants={staggerChild}
                className="group rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-brand/40"
              >
                <DataIcon name={v.icon} className="size-7 text-brand" strokeWidth={1.6} />
                <h3 className="mt-3 font-display text-2xl tracking-wide text-paper">{v.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{v.text}</p>
              </m.div>
            ))}
          </Stagger>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-white/[0.07] py-6">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse text-center sm:text-left">
                <dt className="text-xs uppercase tracking-widest text-muted sm:text-sm">{s.label}</dt>
                <dd className="whitespace-nowrap font-display text-3xl tracking-wide text-gradient sm:text-5xl 2xl:text-6xl">
                  <Counter value={s.value} decimals={s.decimals} prefix={s.prefix} />
                </dd>
              </div>
            ))}
          </dl>

          <Reveal delay={0.1}>
            <p className="mt-8 font-display text-3xl tracking-wide text-paper sm:text-4xl">
              “{site.tagline}” <span className="text-lg text-brand">— {site.owner.name}</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
