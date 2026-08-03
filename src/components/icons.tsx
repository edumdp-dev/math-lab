import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function svgProps({ size = 24, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
    ...props,
  }
}

export function IconLock(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.2" />
      <path d="M8 10.5V7.4a4 4 0 0 1 8 0v3.1" />
      <path d="M12 14v2.2" />
    </svg>
  )
}

export function IconUnlock(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2.2" />
      <path d="M8 10.5V7.6a4 4 0 0 1 7.2-2.4" />
      <path d="M12 14v2.2" />
    </svg>
  )
}

export function IconMusic(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="7.2" cy="17.2" r="2.4" />
      <circle cx="17" cy="15.2" r="2.4" />
      <path d="M9.6 16.8V6.4l9.8-2v10.4" />
      <path d="M9.6 9.2 19.4 7" />
    </svg>
  )
}

export function IconArrowLeft(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M14.5 6 9 12l5.5 6" />
      <path d="M9 12h11" />
    </svg>
  )
}

export function IconDice(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="4" y="4" width="16" height="16" rx="3.2" />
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
    <svg {...svgProps(props)}>
      <rect x="8.5" y="8" width="10.5" height="10.5" rx="2" />
      <path d="M6.5 15.2V6.8A2.3 2.3 0 0 1 8.8 4.5h8.2" />
    </svg>
  )
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="m5.5 12.5 4.1 4.1 8.9-8.9" />
    </svg>
  )
}

export function IconSpinner(props: IconProps) {
  return (
    <svg {...svgProps(props)} className={`spin ${props.className ?? ''}`}>
      <path d="M12 4a8 8 0 1 1-7.5 5.3" />
    </svg>
  )
}

export function IconReset(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4.5 12a7.5 7.5 0 1 0 2-5.1" />
      <path d="M4.5 4.8v4.6h4.6" />
    </svg>
  )
}

export function IconExternal(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M14 5h5v5" />
      <path d="M10 14 19 5" />
      <path d="M17 13.8V18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4.2" />
    </svg>
  )
}

export function IconTrap(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M5 17c1.8-6 4.2-9.5 7-9.5S17.2 11 19 17" />
      <path d="M8 17v2.5M12 12.5V19.5M16 17v2.5" />
      <path d="M7 9.5c1.5-2 3.2-3 5-3s3.5 1 5 3" />
      <circle cx="12" cy="7" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconFunk(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="8.2" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <path d="M12 3.8v2.4M12 17.8v2.4M3.8 12h2.4M17.8 12h2.4" />
      <path d="m7.2 7.2 1.7 1.7M15.1 15.1l1.7 1.7M16.8 7.2l-1.7 1.7M8.9 15.1l-1.7 1.7" />
    </svg>
  )
}

export function IconRap(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="8.2" y="3.8" width="7.6" height="11" rx="3.8" />
      <path d="M12 14.8v3.4" />
      <path d="M8.2 20.2h7.6" />
      <path d="M5.8 11.2H4.6A1.8 1.8 0 0 0 2.8 13v0a1.8 1.8 0 0 0 1.8 1.8h1.2" />
      <path d="M18.2 11.2h1.2a1.8 1.8 0 0 1 1.8 1.8v0a1.8 1.8 0 0 1-1.8 1.8h-1.2" />
    </svg>
  )
}

export function IconPop(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path
        d="M12 3.6 13.7 9h5.7l-4.6 3.4 1.8 5.5L12 14.8 7.4 17.9l1.8-5.5L4.6 9h5.7L12 3.6Z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M12 3.6 13.7 9h5.7l-4.6 3.4 1.8 5.5L12 14.8 7.4 17.9l1.8-5.5L4.6 9h5.7L12 3.6Z" />
    </svg>
  )
}

export function IconRock(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M8.2 14.8c.8 1.7 2.2 2.9 3.8 2.9s3-1.2 3.8-2.9" />
      <path d="m7 9.5 2.2-4.2L12 8l2.8-2.7L17 9.5" />
      <path d="M6.2 13.2h11.6" />
      <path d="M9.2 13.2 8 19.2M14.8 13.2 16 19.2" />
    </svg>
  )
}

export function IconElectronic(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <rect x="3.8" y="7" width="16.4" height="10" rx="2.2" />
      <path d="M7.5 10.2v3.6M12 9v6M16.5 10.2v3.6" />
      <path d="M8 17v2.2M16 17v2.2" />
      <path d="M9.5 7V5.2M14.5 7V5.2" />
    </svg>
  )
}

export function IconRnb(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M5 15.8c2.4-4.4 5.2-6.6 7-6.6s4.6 2.2 7 6.6" />
      <path d="M8.2 10.2c.7-.7 1.6-1.1 2.5-1.1" />
      <path d="M15.8 10.2c-.7-.7-1.6-1.1-2.5-1.1" />
      <path d="M9 17.8c.9.7 1.9 1.1 3 1.1s2.1-.4 3-1.1" />
      <circle cx="9.2" cy="12.4" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="14.8" cy="12.4" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function IconIndie(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4.5 14.5a7.5 7.5 0 0 1 15 0" />
      <path d="M7.2 14.5a4.8 4.8 0 0 1 9.6 0" />
      <circle cx="12" cy="14.5" r="1.5" fill="currentColor" stroke="none" />
      <path d="M12 8.8V4.8" />
      <path d="m9.8 6.4 2.2-1.6 2.2 1.6" />
    </svg>
  )
}

export function IconFocus(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="2.4" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2" />
    </svg>
  )
}

export function IconWorkout(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M5.5 8.8v6.4M18.5 8.8v6.4" />
      <path d="M8 10.2v3.6M16 10.2v3.6" />
      <path d="M8 12h8" />
      <path d="M3.8 10.4v3.2M20.2 10.4v3.2" />
    </svg>
  )
}

export function IconChill(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M6.2 15.2h11.6A3.8 3.8 0 0 0 16.8 8a4.8 4.8 0 0 0-9.1 1.3A3.3 3.3 0 0 0 6.2 15.2Z" />
    </svg>
  )
}

export function IconParty(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="m8.2 20 3.8-15.4L16 20" />
      <path d="M9.6 14.2h5" />
      <path d="m5.8 7.2 1.7 1.5M18.2 7.2 16.5 8.7M7 4.8 8.1 6.3M17 4.8 15.9 6.3" />
    </svg>
  )
}

export function IconSad(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="8" />
      <path d="M9 10.2h.01M15 10.2h.01" />
      <path d="M9 16c1-.9 2-1.35 3-1.35S14 15.1 15 16" />
    </svg>
  )
}

export function IconDrive(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="m4.2 15.2 2-5.7A2 2 0 0 1 8.1 8h7.8a2 2 0 0 1 1.9 1.5l2 5.7" />
      <path d="M4.2 15.2h15.6v1.3a1.4 1.4 0 0 1-1.4 1.4H5.6a1.4 1.4 0 0 1-1.4-1.4v-1.3Z" />
      <circle cx="7.6" cy="16" r="0.95" fill="currentColor" stroke="none" />
      <circle cx="16.4" cy="16" r="0.95" fill="currentColor" stroke="none" />
      <path d="M8.4 11.2h7.2" />
    </svg>
  )
}

export function IconSun(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="3.6" />
      <path d="M12 3.6v2M12 18.4v2M3.6 12h2M18.4 12h2M6.1 6.1l1.4 1.4M16.5 16.5l1.4 1.4M17.9 6.1l-1.4 1.4M7.5 16.5l-1.4 1.4" />
    </svg>
  )
}

export function IconAfternoon(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="13" r="4.2" />
      <path d="M12 4.5v2.2M5.2 9.2l1.7 1M18.8 9.2l-1.7 1" />
      <path d="M4.8 18.5h14.4" />
    </svg>
  )
}

export function IconMoon(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M16.8 14.6A6.6 6.6 0 0 1 9.4 5.4 7.1 7.1 0 1 0 16.8 14.6Z" />
    </svg>
  )
}

export function IconLate(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.2V12l3.2 2" />
    </svg>
  )
}

export function IconEnergyLow(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M12 4.2v3.2" />
      <path d="M9.2 20h5.6" />
      <path d="M10 14.2h4l-.9 5.8h-2.2L10 14.2Z" />
      <path d="M9.3 8.2h5.4L13.8 14H10.2L9.3 8.2Z" />
    </svg>
  )
}

export function IconEnergyMid(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="m11 3.2-6.2 10.2h5.2L8.8 20.8 18.4 9.8h-5.1L14.4 3.2H11Z" />
    </svg>
  )
}

export function IconEnergyHigh(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="m10.2 2.5-7 11.2h6.1L7.4 21.5 19.8 8.8h-6l2.2-6.3H10.2Z" />
    </svg>
  )
}

export function IconClassic(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="2.1" />
      <path d="M12 4.8v2M12 17.2v2" />
    </svg>
  )
}

export function IconMix(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M7 5.5v13" />
      <path d="M17 5.5v13" />
      <path d="M7 8.8c3.2-3.2 6.8 3.2 10 0" />
      <path d="M7 15.2c3.2 3.2 6.8-3.2 10 0" />
    </svg>
  )
}

export function IconNew(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M12 4.2v7.2" />
      <path d="m8.4 7.8 3.6-3.6 3.6 3.6" />
      <path d="M6.2 13.8v3.4A2 2 0 0 0 8.2 19.2h7.6a2 2 0 0 0 2-2v-3.4" />
    </svg>
  )
}

export function IconSpotify(props: IconProps) {
  return (
    <svg {...svgProps({ ...props, strokeWidth: 0 })} fill="currentColor">
      <path d="M12 2a10 10 0 1 0 .01 20.01A10 10 0 0 0 12 2Zm4.58 14.45a.78.78 0 0 1-1.07.26c-2.93-1.79-6.62-2.2-10.97-1.2a.78.78 0 1 1-.35-1.52c4.74-1.08 8.83-.62 12.13 1.39a.78.78 0 0 1 .26 1.07Zm1.28-2.85a.94.94 0 0 1-1.29.31c-3.35-2.06-8.46-2.66-12.42-1.46a.94.94 0 1 1-.54-1.8c4.45-1.34 10.06-.68 13.94 1.69a.94.94 0 0 1 .31 1.26Zm.11-2.96C14.2 8.72 8.03 8.5 4.8 9.48a1.08 1.08 0 1 1-.64-2.07c3.7-1.14 10.57-.9 14.75 1.55a1.08 1.08 0 1 1-1.14 1.83Z" />
    </svg>
  )
}

export function IconChevron(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  )
}
