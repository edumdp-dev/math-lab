import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function base({ size = 24, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    ...props,
  }
}

export function IconLock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconUnlock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="5" y="10" width="14" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 7.5-1.5" />
      <circle cx="12" cy="15" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconMusic(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="7.5" cy="17" r="2.5" />
      <circle cx="17.5" cy="15" r="2.5" />
      <path d="M10 17V6.5l10-2V15" />
    </svg>
  )
}

export function IconArrowLeft(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M15 6 9 12l6 6" />
      <path d="M9 12h11" />
    </svg>
  )
}

export function IconDice(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <circle cx="9" cy="9" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="15" cy="9" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="9" cy="15" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="15" cy="15" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconCopy(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="8" y="8" width="11" height="11" rx="2" />
      <path d="M6 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  )
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m5.5 12.5 4 4 9-9" />
    </svg>
  )
}

export function IconSpinner(props: IconProps) {
  return (
    <svg {...base(props)} className={`spin ${props.className ?? ''}`}>
      <path d="M12 4a8 8 0 1 1-8 8" />
    </svg>
  )
}

export function IconReset(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 12a8 8 0 1 0 2.2-5.5" />
      <path d="M4 4v5h5" />
    </svg>
  )
}

export function IconExternal(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M17 13.5V18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4.5" />
    </svg>
  )
}

export function IconTrap(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 16c2-5 4-8 8-8s6 3 8 8" />
      <path d="M8 16v2M12 12v6M16 16v2" />
      <circle cx="12" cy="8" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconFunk(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 18V9.5a2.5 2.5 0 0 1 5 0V18" />
      <path d="M8 13h5" />
      <path d="M16 18V7l3 2" />
    </svg>
  )
}

export function IconRap(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="8" y="3.5" width="8" height="11" rx="4" />
      <path d="M12 14.5v3.5" />
      <path d="M8 21h8" />
      <path d="M6 11H4.5A1.5 1.5 0 0 0 3 12.5v0A1.5 1.5 0 0 0 4.5 14H6" />
      <path d="M18 11h1.5A1.5 1.5 0 0 1 21 12.5v0A1.5 1.5 0 0 1 19.5 14H18" />
    </svg>
  )
}

export function IconPop(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 3.5 13.8 9h5.7l-4.6 3.4 1.8 5.6L12 15.8 7.3 18l1.8-5.6L4.5 9h5.7L12 3.5Z" />
    </svg>
  )
}

export function IconRock(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m12 4 2.2 5.2L20 10l-4.2 3.5L17 19l-5-3.2L7 19l1.2-5.5L4 10l5.8-.8L12 4Z" />
      <path d="M9 14.5c1.2 1 2.5 1.5 3 1.5s1.8-.5 3-1.5" />
    </svg>
  )
}

export function IconElectronic(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="4" y="7" width="16" height="10" rx="2" />
      <path d="M8 10v4M12 9v6M16 10v4" />
      <path d="M7 17v2M17 17v2" />
    </svg>
  )
}

export function IconRnb(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M5 15.5c2.2-4 5-6 7-6s4.8 2 7 6" />
      <circle cx="8.5" cy="10" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="15.5" cy="10" r="1.2" fill="currentColor" stroke="none" />
      <path d="M9 18c1 .8 2 1.2 3 1.2s2-.4 3-1.2" />
    </svg>
  )
}

export function IconIndie(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 14a8 8 0 0 1 16 0" />
      <path d="M7 14a5 5 0 0 1 10 0" />
      <circle cx="12" cy="14" r="1.5" fill="currentColor" stroke="none" />
      <path d="M12 8V5" />
    </svg>
  )
}

export function IconFocus(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
    </svg>
  )
}

export function IconWorkout(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 9v6M18 9v6" />
      <path d="M8 10.5v3M16 10.5v3" />
      <path d="M8 12h8" />
      <path d="M4 10.5v3M20 10.5v3" />
    </svg>
  )
}

export function IconChill(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M6 15h12a4 4 0 0 0-1.2-7.7A5 5 0 0 0 7 9a3.5 3.5 0 0 0-1 6Z" />
    </svg>
  )
}

export function IconParty(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M8 20 12 4l4 16" />
      <path d="M9.5 14h5" />
      <path d="m6 7 1.5 1.5M18 7 16.5 8.5M7 4.5 8 6M17 4.5 16 6" />
    </svg>
  )
}

export function IconSad(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 10h.01M15 10h.01" />
      <path d="M9 16c1-.9 2-1.3 3-1.3s2 .4 3 1.3" />
    </svg>
  )
}

export function IconDrive(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M4 15.5 6.2 9.5A2 2 0 0 1 8.1 8h7.8a2 2 0 0 1 1.9 1.5L20 15.5" />
      <path d="M4 15.5h16v1.2a1.3 1.3 0 0 1-1.3 1.3H5.3A1.3 1.3 0 0 1 4 16.7v-1.2Z" />
      <circle cx="7.5" cy="16" r="1" fill="currentColor" stroke="none" />
      <circle cx="16.5" cy="16" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconSun(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M18 6l-1.4 1.4M7.4 16.6 6 18" />
    </svg>
  )
}

export function IconAfternoon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 5v2M12 4v0" />
      <path d="M5 12h2M17 12h2" />
    </svg>
  )
}

export function IconMoon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M16.5 14.5A6.5 6.5 0 0 1 9.2 5.3 7 7 0 1 0 16.5 14.5Z" />
    </svg>
  )
}

export function IconLate(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7v5l3 2" />
    </svg>
  )
}

export function IconEnergyLow(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 4v4" />
      <path d="M9 20h6" />
      <path d="M10 14h4l-1 6h-2l-1-6Z" />
      <path d="M9 8h6l-1 6H10L9 8Z" />
    </svg>
  )
}

export function IconEnergyMid(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m11 3-6 10h5l-1 8 7-11h-5l1-7Z" />
    </svg>
  )
}

export function IconEnergyHigh(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="m10 2-7 11h6l-2 9 10-13h-6l2-7Z" />
    </svg>
  )
}

export function IconClassic(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="7" />
      <circle cx="12" cy="12" r="2" />
      <path d="M12 5v2M12 17v2" />
    </svg>
  )
}

export function IconMix(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 6v12" />
      <path d="M17 6v12" />
      <path d="M7 9c3-3 7 3 10 0" />
      <path d="M7 15c3 3 7-3 10 0" />
    </svg>
  )
}

export function IconNew(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M12 4v8" />
      <path d="m8 8 4-4 4 4" />
      <path d="M6 14v3a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3" />
    </svg>
  )
}

export function IconSpotify(props: IconProps) {
  return (
    <svg {...base({ ...props, strokeWidth: 0 })} fill="currentColor">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.6 14.4a.75.75 0 0 1-1.03.25c-2.82-1.72-6.38-2.11-10.57-1.16a.75.75 0 1 1-.33-1.46c4.56-1.04 8.5-.6 11.68 1.34a.75.75 0 0 1 .25 1.03Zm1.23-2.74a.9.9 0 0 1-1.24.3c-3.23-1.98-8.15-2.56-11.96-1.4a.9.9 0 1 1-.52-1.72c4.28-1.3 9.68-.66 13.42 1.63a.9.9 0 0 1 .3 1.19Zm.1-2.85C14.3 8.6 8.3 8.4 5.2 9.35a1.05 1.05 0 1 1-.62-2c3.55-1.1 10.2-.88 14.22 1.5a1.05 1.05 0 1 1-1.07 1.8Z" />
    </svg>
  )
}
