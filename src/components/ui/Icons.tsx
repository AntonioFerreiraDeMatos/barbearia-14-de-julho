import {
  Accessibility,
  Armchair,
  Award,
  Baby,
  Calendar,
  Car,
  AirVent,
  Coffee,
  Droplets,
  GraduationCap,
  Heart,
  Music,
  Package,
  Paintbrush,
  Palette,
  Scissors,
  Shield,
  ChessKnight,
  Sparkles,
  Star,
  Target,
  Tv,
  Users,
  Wifi,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react'
import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number | string }

/** Ícone do WhatsApp (marcas não vêm no lucide). */
export function WhatsAppIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.76-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}

export function InstagramIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function GoogleIcon({ size = 24, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" {...props}>
      <path
        fill="#4285F4"
        d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.81Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.92l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.28A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.28v-3.1H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l4-3.1Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.43-3.43C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l4 3.1C6.23 6.88 8.88 4.77 12 4.77Z"
      />
    </svg>
  )
}

/** Degradê: barras que vão sumindo */
function FadeIcon({ size = 24, ...props }: LucideProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      {...(props as SVGProps<SVGSVGElement>)}
    >
      <rect x="3" y="3" width="3.2" height="18" rx="1.2" />
      <rect x="8.2" y="3" width="3.2" height="18" rx="1.2" opacity=".72" />
      <rect x="13.4" y="3" width="3.2" height="18" rx="1.2" opacity=".45" />
      <rect x="18.6" y="3" width="2.4" height="18" rx="1.2" opacity=".2" />
    </svg>
  )
}

/** Bigode (barba) */
function BeardIcon({ size = 24, ...props }: LucideProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...(props as SVGProps<SVGSVGElement>)}
    >
      <path d="M12 10.5c-1.6-1.9-4.1-2.4-5.9-1.2-1.4.9-2 2.6-3.6 2.5.9 2.2 3.4 3.4 5.8 2.7 1.6-.5 2.9-1.6 3.7-3.2.8 1.6 2.1 2.7 3.7 3.2 2.4.7 4.9-.5 5.8-2.7-1.6.1-2.2-1.6-3.6-2.5-1.8-1.2-4.3-.7-5.9 1.2Z" />
      <path d="M7 16.5c1.3 2.6 3 4 5 4s3.7-1.4 5-4" opacity=".6" />
    </svg>
  )
}

const ICONS: Record<string, LucideIcon | typeof FadeIcon> = {
  star: Star,
  users: Users,
  baby: Baby,
  accessibility: Accessibility,
  heart: Heart,
  shield: Shield,
  armchair: Armchair,
  award: Award,
  target: Target,
  graduation: GraduationCap,
  calendar: Calendar,
  chess: ChessKnight,
  sparkles: Sparkles,
  tv: Tv,
  music: Music,
  wifi: Wifi,
  coffee: Coffee,
  car: Car,
  aircon: AirVent,
  scissors: Scissors,
  fade: FadeIcon,
  beard: BeardIcon,
  spa: Droplets,
  brush: Paintbrush,
  palette: Palette,
  package: Package,
}

/** Ícone pelo nome usado em src/data (ex.: 'star', 'baby'). */
export function DataIcon({ name, ...props }: LucideProps & { name: string }) {
  const Icon = ICONS[name] ?? Sparkles
  return <Icon aria-hidden="true" {...props} />
}
