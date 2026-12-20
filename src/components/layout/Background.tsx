/** Fundo fixo do site: grade neon muito sutil + brilhos + textura de ruído. */
export function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-50 overflow-hidden bg-ink">
      <div className="absolute inset-0 bg-grid opacity-[0.35] [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />
      <div className="absolute -left-[20%] top-[30%] size-[70vmax] rounded-full bg-[radial-gradient(circle,rgb(252_200_12/0.06),transparent_60%)]" />
      <div className="absolute -right-[25%] bottom-[-20%] size-[60vmax] rounded-full bg-[radial-gradient(circle,rgb(252_200_12/0.035),transparent_60%)]" />
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />
    </div>
  )
}

/** Link "pular para o conteúdo" (acessibilidade por teclado). */
export function SkipLink() {
  return (
    <a
      href="#conteudo"
      className="fixed left-4 top-4 z-[300] -translate-y-24 rounded-full bg-brand px-5 py-3 font-bold text-ink transition-transform focus:translate-y-0"
    >
      Pular para o conteúdo
    </a>
  )
}
