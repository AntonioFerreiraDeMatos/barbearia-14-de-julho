/**
 * Cena 3D do topo (React Three Fiber)
 * ---------------------------------------------------------------------------
 *  - Medalhão metálico com o logo da barbearia na face (gira na entrada)
 *  - Duas navalhas cruzadas atrás (referência ao emblema)
 *  - Anéis de neon orbitando + partículas douradas
 *  - Segue o mouse e reage à rolagem
 *
 *  Este arquivo é carregado sob demanda (code splitting): o three.js só é
 *  baixado depois que o topo do site já apareceu.
 */
import { Environment, Float, Lightformer, PerformanceMonitor, Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import * as THREE from 'three'

const BRAND = '#FCC80C'
const NEON = '#FFDE3A'
const TEX_SIZE = 1024

interface HeroSceneProps {
  logoUrl?: string | null
  active: boolean
  compact?: boolean
  onReady?: () => void
}

/* ---------- ponteiro global (o canvas não captura eventos) ---------- */
const pointer = { x: 0, y: 0 }
function usePointerTracking() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}

const easeOut = (t: number, p = 3) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), p)

/* ---------- textura da face do medalhão ---------- */
function paintPlaceholder(ctx: CanvasRenderingContext2D) {
  const s = TEX_SIZE
  const c = s / 2
  ctx.clearRect(0, 0, s, s)
  const g = ctx.createRadialGradient(c, c * 0.75, s * 0.05, c, c, c)
  g.addColorStop(0, '#2b2b2b')
  g.addColorStop(1, '#060606')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(c, c, c, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = BRAND
  ctx.lineWidth = s * 0.02
  ctx.beginPath()
  ctx.arc(c, c, c * 0.88, 0, Math.PI * 2)
  ctx.stroke()
  ctx.lineWidth = s * 0.006
  ctx.beginPath()
  ctx.arc(c, c, c * 0.8, 0, Math.PI * 2)
  ctx.stroke()
  ctx.fillStyle = BRAND
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `${s * 0.46}px "Bebas Neue", Impact, sans-serif`
  ctx.fillText('14', c, c * 1.02)
  ctx.font = `${s * 0.085}px "Bebas Neue", Impact, sans-serif`
  ctx.fillText('B A R B E A R I A', c, c * 0.5)
  ctx.fillText('D E   J U L H O', c, c * 1.52)
}

function paintLogo(ctx: CanvasRenderingContext2D, img: HTMLImageElement) {
  const s = TEX_SIZE
  const c = s / 2
  ctx.clearRect(0, 0, s, s)
  ctx.fillStyle = '#0a0a0a'
  ctx.beginPath()
  ctx.arc(c, c, c, 0, Math.PI * 2)
  ctx.fill()
  ctx.save()
  ctx.beginPath()
  ctx.arc(c, c, c * 0.98, 0, Math.PI * 2)
  ctx.clip()
  const ratio = Math.min((s * 0.98) / img.width, (s * 0.98) / img.height)
  const w = img.width * ratio
  const h = img.height * ratio
  ctx.drawImage(img, c - w / 2, c - h / 2, w, h)
  ctx.restore()
}

function useFaceTexture(logoUrl?: string | null) {
  const [texture] = useState(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = TEX_SIZE
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = 8
    return tex
  })

  useEffect(() => {
    const canvas = texture.image as HTMLCanvasElement
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let cancelled = false
    const refresh = () => {
      texture.needsUpdate = true
    }
    const placeholder = () => {
      document.fonts
        .load(`100px "Bebas Neue"`)
        .catch(() => undefined)
        .finally(() => {
          if (cancelled) return
          paintPlaceholder(ctx)
          refresh()
        })
    }
    if (logoUrl) {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        if (cancelled) return
        paintLogo(ctx, img)
        refresh()
      }
      img.onerror = placeholder
      img.src = logoUrl
    } else {
      placeholder()
    }
    return () => {
      cancelled = true
    }
  }, [logoUrl, texture])

  useEffect(() => () => texture.dispose(), [texture])
  return texture
}

/* Halo luminoso atrás do medalhão (simula "bloom" sem pós-processamento) */
function useGlowTexture() {
  const [tex] = useState(() => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 256
    const ctx = canvas.getContext('2d')
    if (ctx) {
      const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128)
      g.addColorStop(0, 'rgba(255, 222, 58,0.55)')
      g.addColorStop(0.35, 'rgba(252, 200, 12,0.18)')
      g.addColorStop(1, 'rgba(252, 200, 12,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 256, 256)
    }
    const t = new THREE.CanvasTexture(canvas)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  })
  useEffect(() => () => tex.dispose(), [tex])
  return tex
}

/* ---------- Medalhão ---------- */
function Medallion({ logoUrl }: { logoUrl?: string | null }) {
  const face = useFaceTexture(logoUrl)
  const ref = useRef<THREE.Group>(null)

  useFrame((state) => {
    const g = ref.current
    if (!g) return
    const t = state.clock.elapsedTime
    // entrada: gira 2 voltas desacelerando; depois balança suavemente
    g.rotation.y = (1 - easeOut(t / 2.2, 4)) * -Math.PI * 4 + Math.sin(t * 0.55) * 0.22
  })

  return (
    <group ref={ref}>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[1.5, 1.5, 0.22, 128, 1]} />
        <meshStandardMaterial color={BRAND} metalness={1} roughness={0.28} />
      </mesh>
      {[0.11, -0.11].map((z) => (
        <mesh key={z} position-z={z}>
          <torusGeometry args={[1.44, 0.065, 32, 180]} />
          <meshStandardMaterial color={NEON} metalness={1} roughness={0.16} />
        </mesh>
      ))}
      <mesh position-z={0.116}>
        <circleGeometry args={[1.39, 128]} />
        <meshStandardMaterial map={face} metalness={0.25} roughness={0.42} />
      </mesh>
      <mesh position-z={-0.116} rotation-y={Math.PI}>
        <circleGeometry args={[1.39, 128]} />
        <meshStandardMaterial map={face} metalness={0.25} roughness={0.42} />
      </mesh>
    </group>
  )
}

/* ---------- Navalha (lâmina + cabo) ---------- */
function roundedRect(x: number, y: number, w: number, h: number, r: number) {
  const s = new THREE.Shape()
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y)
  s.quadraticCurveTo(x + w, y, x + w, y + r)
  s.lineTo(x + w, y + h - r)
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  s.lineTo(x + r, y + h)
  s.quadraticCurveTo(x, y + h, x, y + h - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

function useRazorGeometries() {
  const geos = useMemo(() => {
    const blade = new THREE.Shape()
    blade.moveTo(0, -0.2)
    blade.lineTo(2.0, -0.21)
    blade.quadraticCurveTo(2.45, -0.19, 2.4, 0.22)
    blade.lineTo(0.22, 0.22)
    blade.quadraticCurveTo(0.02, 0.22, -0.04, 0.04)
    blade.lineTo(0, -0.2)
    const bladeGeo = new THREE.ExtrudeGeometry(blade, {
      depth: 0.035,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 24,
    })
    bladeGeo.translate(0, 0, -0.0175)

    const tang = new THREE.Shape()
    tang.moveTo(-0.6, -0.1)
    tang.lineTo(0.03, -0.13)
    tang.lineTo(0.03, 0.15)
    tang.lineTo(-0.6, 0.11)
    tang.closePath()
    const tangGeo = new THREE.ExtrudeGeometry(tang, {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
    })
    tangGeo.translate(0, 0, -0.025)

    const handleGeo = new THREE.ExtrudeGeometry(roundedRect(-2.8, -0.17, 2.3, 0.34, 0.16), {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 5,
      curveSegments: 18,
    })
    handleGeo.translate(0, 0, -0.06)
    return { bladeGeo, tangGeo, handleGeo }
  }, [])

  useEffect(
    () => () => {
      geos.bladeGeo.dispose()
      geos.tangGeo.dispose()
      geos.handleGeo.dispose()
    },
    [geos],
  )
  return geos
}

function Razor({ angle, delay }: { angle: number; delay: number }) {
  const { bladeGeo, tangGeo, handleGeo } = useRazorGeometries()
  const ref = useRef<THREE.Group>(null)

  useFrame((state) => {
    const g = ref.current
    if (!g) return
    const t = state.clock.elapsedTime
    // as navalhas "abrem" em X durante a entrada
    g.rotation.z = angle * easeOut((t - delay) / 1.4, 3) + Math.sin(t * 0.7 + delay * 3) * 0.035
  })

  return (
    <group ref={ref} position-z={-0.5}>
      <group position-x={0.2} scale={0.98}>
        <mesh geometry={bladeGeo}>
          <meshStandardMaterial color="#e9edf0" metalness={0.92} roughness={0.22} envMapIntensity={2.2} />
        </mesh>
        {/* fio da navalha com brilho */}
        <mesh position={[1.2, -0.205, 0.03]}>
          <boxGeometry args={[2.0, 0.012, 0.01]} />
          <meshBasicMaterial color="#fff6cc" toneMapped={false} />
        </mesh>
        <mesh geometry={tangGeo}>
          <meshStandardMaterial color="#c9ccce" metalness={0.9} roughness={0.28} envMapIntensity={1.8} />
        </mesh>
        <mesh geometry={handleGeo}>
          <meshPhysicalMaterial
            color="#0d0d0d"
            metalness={0.3}
            roughness={0.25}
            clearcoat={1}
            clearcoatRoughness={0.12}
          />
        </mesh>
        {/* filete neon no cabo */}
        <mesh position={[-1.65, 0, 0.1]}>
          <boxGeometry args={[1.7, 0.025, 0.01]} />
          <meshBasicMaterial color={NEON} toneMapped={false} />
        </mesh>
        {/* pinos dourados */}
        {[-2.6, -0.7].map((x) => (
          <mesh key={x} position={[x, 0, 0.1]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[0.055, 0.055, 0.02, 24]} />
            <meshStandardMaterial color={BRAND} metalness={1} roughness={0.2} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

/* ---------- Anéis de neon ---------- */
function NeonRing({
  radius,
  tube,
  tilt,
  speed,
  color,
  opacity = 1,
}: {
  radius: number
  tube: number
  tilt: [number, number, number]
  speed: number
  color: string
  opacity?: number
}) {
  const ref = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.z += dt * speed
  })
  return (
    <group rotation={tilt}>
      <group ref={ref}>
        <mesh>
          <torusGeometry args={[radius, tube, 8, 220]} />
          <meshBasicMaterial color={color} toneMapped={false} transparent opacity={opacity} />
        </mesh>
        <mesh position-x={radius}>
          <sphereGeometry args={[0.05, 16, 16]} />
          <meshBasicMaterial color="#fff6cc" toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

/* ---------- Rig: mouse + rolagem + entrada ---------- */
function Rig({ children }: { children: ReactNode }) {
  const ref = useRef<THREE.Group>(null)
  usePointerTracking()

  useFrame((state, dt) => {
    const g = ref.current
    if (!g) return
    const scroll = Math.min(1, window.scrollY / window.innerHeight)
    const damp = THREE.MathUtils.damp
    g.rotation.y = damp(g.rotation.y, pointer.x * 0.45 + scroll * 0.9, 3, dt)
    g.rotation.x = damp(g.rotation.x, -pointer.y * 0.3 + scroll * 0.4, 3, dt)
    g.position.y = damp(g.position.y, -scroll * 0.7, 4, dt)
    g.scale.setScalar(0.35 + 0.65 * easeOut(state.clock.elapsedTime / 1.5, 3))
  })

  return <group ref={ref}>{children}</group>
}

function Glow() {
  const tex = useGlowTexture()
  return (
    <mesh position-z={-1.2} scale={5.2}>
      <planeGeometry />
      <meshBasicMaterial
        map={tex}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
      />
    </mesh>
  )
}

export default function HeroScene({ logoUrl, active, compact = false, onReady }: HeroSceneProps) {
  const maxDpr = compact ? 1.5 : 1.75
  const [dpr, setDpr] = useState(maxDpr)

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 9.6], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }}
      frameloop={active ? 'always' : 'never'}
      onCreated={() => onReady?.()}
      aria-hidden="true"
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(maxDpr)} />
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 6]} intensity={2.4} color="#fff4d6" />
      <pointLight position={[-4, -2, 3]} intensity={28} distance={14} color={NEON} />
      <pointLight position={[4, 2, -2]} intensity={14} distance={12} color="#F0A800" />

      <Suspense fallback={null}>
        <Rig>
          <Glow />
          <Float speed={1.3} rotationIntensity={0.25} floatIntensity={0.55}>
            <Medallion logoUrl={logoUrl} />
            <Razor angle={Math.PI / 4} delay={0.5} />
            <Razor angle={(Math.PI * 3) / 4} delay={0.62} />
          </Float>
          <NeonRing radius={2.35} tube={0.012} tilt={[1.18, 0.25, 0]} speed={0.35} color={NEON} />
          <NeonRing radius={2.7} tube={0.008} tilt={[-1.05, -0.45, 0.3]} speed={-0.22} color={BRAND} opacity={0.65} />
        </Rig>
        <Sparkles count={compact ? 40 : 80} scale={[7, 5.5, 4]} size={2.4} speed={0.35} color={NEON} opacity={0.85} />
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 3, 5]} scale={[10, 2, 1]} />
          <Lightformer form="rect" intensity={1.4} color="#fff3d1" position={[0, 0, 7]} scale={[14, 14, 1]} />
          <Lightformer
            form="rect"
            intensity={5}
            color={NEON}
            position={[-5, 0, 2]}
            rotation-y={Math.PI / 2}
            scale={[8, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={2}
            color="#F0A800"
            position={[5, -1, 1]}
            rotation-y={-Math.PI / 2}
            scale={[8, 2, 1]}
          />
          <Lightformer form="ring" intensity={2.5} color={BRAND} position={[0, -3, 4]} scale={3} />
        </Environment>
      </Suspense>
    </Canvas>
  )
}
