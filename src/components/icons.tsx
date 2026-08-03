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
      {/* speaker / 808 sub */}
      <rect x="4" y="6" width="7" height="12" rx="1.5" />
      <path d="M11 8.5 18.5 5v14L11 15.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M11 8.5 18.5 5v14L11 15.5Z" />
      <circle cx="7.5" cy="12" r="2.1" />
      <path d="M20 9.2c1 .9 1.6 2.1 1.6 3.4S21 14.9 20 15.8" />
    </svg>
  )
}

export function IconFunk(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      {/* paredão / stacked speakers */}
      <rect x="5" y="4" width="14" height="7" rx="1.4" />
      <rect x="5" y="13" width="14" height="7" rx="1.4" />
      <circle cx="12" cy="7.5" r="2" fill="currentColor" fillOpacity="0.15" />
      <circle cx="12" cy="7.5" r="2" />
      <circle cx="9" cy="16.5" r="1.5" />
      <circle cx="15" cy="16.5" r="1.5" />
    </svg>
  )
}

export function IconRap(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      {/* handheld mic */}
      <path d="M9 3.8h6a2.4 2.4 0 0 1 0 4.8H9a2.4 2.4 0 0 1 0-4.8Z" fill="currentColor" fillOpacity="0.12" />
      <path d="M9 3.8h6a2.4 2.4 0 0 1 0 4.8H9a2.4 2.4 0 0 1 0-4.8Z" />
      <path d="M10 4.6v3.2M12 4.6v3.2M14 4.6v3.2" />
      <path d="M12 8.6v5.4" />
      <path d="M9.2 14h5.6" />
      <path d="M10.5 14 9 20.2M13.5 14 15 20.2" />
      <path d="M8.5 20.2h7" />
    </svg>
  )
}

export function IconPop(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      {/* sparkle burst */}
      <path
        d="M12 2.8 13.4 8.2 18.8 9.6 13.4 11 12 16.4 10.6 11 5.2 9.6 10.6 8.2 12 2.8Z"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <path d="M12 2.8 13.4 8.2 18.8 9.6 13.4 11 12 16.4 10.6 11 5.2 9.6 10.6 8.2 12 2.8Z" />
      <path d="M18.2 14.2 18.8 16.4 21 17l-2.2.6-.6 2.2-.6-2.2-2.2-.6 2.2-.6.6-2.2Z" />
      <path d="M5.4 15.5 5.8 17 7.3 17.4 5.8 17.8 5.4 19.3 5 17.8 3.5 17.4 5 17 5.4 15.5Z" />
    </svg>
  )
}

export function IconRock(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      {/* metal horns /m\ hand */}
      <path d="M7.2 20.2V10.5a1.4 1.4 0 0 1 2.8 0v4.2" />
      <path d="M10 14.8V8.2a1.4 1.4 0 0 1 2.8 0v6.2" />
      <path d="M12.8 14.4V9.4a1.4 1.4 0 0 1 2.8 0v5.4" />
      <path d="M15.6 14.8V6.8a1.4 1.4 0 1 1 2.8 0v13.4" />
      <path d="M7.2 15.6c1.4 2.4 3.4 3.6 4.8 3.6s3.4-1.2 4.8-3.6" />
    </svg>
  )
}

export function IconElectronic(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      {/* vinyl + tonearm */}
      <circle cx="11" cy="13" r="7.2" fill="currentColor" fillOpacity="0.1" />
      <circle cx="11" cy="13" r="7.2" />
      <circle cx="11" cy="13" r="2.2" />
      <circle cx="11" cy="13" r="0.7" fill="currentColor" stroke="none" />
      <path d="M16.8 5.2 20 4.4l-.4 3.2-1.6.4" />
      <path d="M18.4 5.6 14.2 10" />
    </svg>
  )
}

export function IconRnb(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      {/* heart + waveform */}
      <path
        d="M12 20s-6.2-3.8-7.8-7.2C2.8 9.8 4 7.2 6.4 6.6c1.5-.4 3 .3 3.8 1.6.8-1.3 2.3-2 3.8-1.6 2.4.6 3.6 3.2 2.2 6.2C18.2 16.2 12 20 12 20Z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M12 20s-6.2-3.8-7.8-7.2C2.8 9.8 4 7.2 6.4 6.6c1.5-.4 3 .3 3.8 1.6.8-1.3 2.3-2 3.8-1.6 2.4.6 3.6 3.2 2.2 6.2C18.2 16.2 12 20 12 20Z" />
      <path d="M8.2 12.4h1.4l1 2.2 1.6-4.4 1.2 3.2H15" />
    </svg>
  )
}

export function IconIndie(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      {/* cassette */}
      <rect x="3.5" y="6.5" width="17" height="11" rx="2" fill="currentColor" fillOpacity="0.1" />
      <rect x="3.5" y="6.5" width="17" height="11" rx="2" />
      <circle cx="8.2" cy="12" r="2" />
      <circle cx="15.8" cy="12" r="2" />
      <path d="M10.2 12h3.6" />
      <path d="M7 8.4h10" />
      <path d="M7 15.6h4" />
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

export function IconStudy(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M4.5 7.5 12 4.5 19.5 7.5 12 10.5 4.5 7.5Z" />
      <path d="M7 9v6.2c0 .8 2.2 2.3 5 2.3s5-1.5 5-2.3V9" />
      <path d="M19.5 7.5V15" />
      <path d="M19.5 15c0 1-1.2 1.8-2.2 1.8" />
    </svg>
  )
}

export function IconRomance(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path
        d="M12 20.2S4.8 15.6 3.6 11.4C2.6 8.2 4.4 5.4 7.4 5c1.8-.3 3.4.7 4.6 2.2C13.2 5.7 14.8 4.7 16.6 5c3 .4 4.8 3.2 3.8 6.4C19.2 15.6 12 20.2 12 20.2Z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M12 20.2S4.8 15.6 3.6 11.4C2.6 8.2 4.4 5.4 7.4 5c1.8-.3 3.4.7 4.6 2.2C13.2 5.7 14.8 4.7 16.6 5c3 .4 4.8 3.2 3.8 6.4C19.2 15.6 12 20.2 12 20.2Z" />
    </svg>
  )
}

export function IconSleep(props: IconProps) {
  return (
    <svg {...svgProps(props)}>
      <path d="M14.8 18.5A7 7 0 0 1 7.2 6.8 7.2 7.2 0 1 0 14.8 18.5Z" />
      <path d="M15.2 5.2h3.4l-3.4 3.6h3.6" />
      <path d="M18.4 10.8h2.2l-2.2 2.3h2.4" />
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
