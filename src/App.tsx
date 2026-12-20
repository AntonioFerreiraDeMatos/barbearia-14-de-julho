import { LazyMotion, MotionConfig } from 'motion/react'
import { Background, SkipLink } from '@/components/layout/Background'
import { CustomCursor } from '@/components/layout/CustomCursor'
import { deferred } from '@/components/layout/Deferred'
import { FloatingButtons } from '@/components/layout/FloatingButtons'
import { Header } from '@/components/layout/Header'
import { Hero } from '@/components/sections/Hero'
import { TrustBar } from '@/components/sections/TrustBar'
import { Marquee } from '@/components/ui/Marquee'
import { RazorDivider } from '@/components/ui/Misc'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

// Seções abaixo da dobra: HTML pré-renderizado, JavaScript só quando o visitante chega perto
const Services = deferred(() => import('@/components/sections/Services').then((m) => ({ default: m.Services })))
const Kids = deferred(() => import('@/components/sections/Kids').then((m) => ({ default: m.Kids })))
const Gallery = deferred(() => import('@/components/sections/Gallery').then((m) => ({ default: m.Gallery })))
const Structure = deferred(() => import('@/components/sections/Structure').then((m) => ({ default: m.Structure })))
const About = deferred(() => import('@/components/sections/About').then((m) => ({ default: m.About })))
const Talents = deferred(() => import('@/components/sections/Talents').then((m) => ({ default: m.Talents })))
const Ritual = deferred(() => import('@/components/sections/Ritual').then((m) => ({ default: m.Ritual })))
const Testimonials = deferred(() =>
  import('@/components/sections/Testimonials').then((m) => ({ default: m.Testimonials })),
)
const InstagramGrid = deferred(() =>
  import('@/components/sections/InstagramGrid').then((m) => ({ default: m.InstagramGrid })),
)
const Contact = deferred(() => import('@/components/sections/Contact').then((m) => ({ default: m.Contact })))
const Footer = deferred(() => import('@/components/layout/Footer').then((m) => ({ default: m.Footer })))

// Motion "enxuto": os componentes usam `m.*` e os recursos de animação chegam num chunk à parte
const loadMotionFeatures = () => import('@/utils/motionFeatures').then((mod) => mod.default)

export default function App() {
  useSmoothScroll()

  return (
    // strict: avisa (erro) se alguém usar `motion.*`, que traria tudo de volta para o JS inicial
    <LazyMotion features={loadMotionFeatures} strict>
      {/* reducedMotion="user": quem pede menos movimento não recebe deslocamentos, só fades */}
      <MotionConfig reducedMotion="user">
        <SkipLink />
        <Background />
        <Header />

        <main id="conteudo" tabIndex={-1} className="outline-none">
          <Hero />
          <TrustBar />
          <Marquee />
          <Services />
          <RazorDivider />
          <Kids />
          <Gallery />
          <RazorDivider />
          <Structure />
          <About />
          <Talents />
          <Ritual />
          <Testimonials />
          <RazorDivider />
          <InstagramGrid />
          <Contact />
        </main>

        <Footer />
        <FloatingButtons />
        <CustomCursor />
      </MotionConfig>
    </LazyMotion>
  )
}
