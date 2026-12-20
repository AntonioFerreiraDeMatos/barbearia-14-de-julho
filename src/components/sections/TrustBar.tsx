import { m } from 'motion/react'
import { DataIcon } from '@/components/ui/Icons'
import { Stagger } from '@/components/ui/Reveal'
import { staggerChild } from '@/components/ui/variants'
import { site } from '@/data/site'

/** Faixa de confiança logo abaixo do topo. */
export function TrustBar() {
  return (
    <section aria-label="Por que confiar na Barbearia 14 de Julho" className="relative z-10 -mt-6 px-4 sm:px-6 lg:px-8">
      <Stagger as="ul" className="mx-auto grid max-w-6xl grid-cols-2 gap-3 lg:grid-cols-4">
        {site.trust.map((item) => (
          <m.li
            key={item.title}
            variants={staggerChild}
            className="group glass relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl p-4 transition-colors duration-500 hover:border-brand/40 min-[420px]:flex-row min-[420px]:items-center sm:gap-4 sm:p-5"
          >
            <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand ring-1 ring-brand/25 transition-all duration-500 group-hover:bg-brand group-hover:text-ink group-hover:shadow-[0_0_24px_rgb(252_200_12/0.6)] sm:size-12">
              <DataIcon name={item.icon} className="size-5 sm:size-6" />
            </span>
            <span className="min-w-0">
              <strong className="block font-display text-xl leading-tight tracking-wide text-paper sm:text-2xl lg:text-[1.35rem] xl:text-2xl">
                {item.title}
              </strong>
              <span className="block text-xs text-muted sm:text-sm">{item.text}</span>
            </span>
          </m.li>
        ))}
      </Stagger>
    </section>
  )
}
