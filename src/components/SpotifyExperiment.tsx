import { motion } from 'framer-motion'
import { useMemo, useState, type ComponentType } from 'react'
import {
  ENERGIES,
  GENRES,
  MOODS,
  TIMES,
  recommend,
  type Energy,
  type GenreId,
  type MoodId,
  type RankedTrack,
  type TasteProfile,
  type TimeSlot,
} from '../data/spotifyCatalog'
import {
  IconAfternoon,
  IconChill,
  IconClassic,
  IconDrive,
  IconElectronic,
  IconEnergyHigh,
  IconEnergyLow,
  IconEnergyMid,
  IconExternal,
  IconFocus,
  IconFunk,
  IconIndie,
  IconLate,
  IconMix,
  IconMoon,
  IconMusic,
  IconNew,
  IconParty,
  IconPop,
  IconRap,
  IconReset,
  IconRnb,
  IconRock,
  IconSad,
  IconSpinner,
  IconSpotify,
  IconSun,
  IconTrap,
  IconWorkout,
} from './icons'

type Step = 0 | 1 | 2 | 3 | 4 | 5
type IconComp = ComponentType<{ size?: number; className?: string }>

const DISCOVERY: {
  id: TasteProfile['discovery']
  label: string
  desc: string
  Icon: IconComp
}[] = [
  { id: 'classicos', label: 'Clássicos', desc: 'Hits consolidados', Icon: IconClassic },
  { id: 'misto', label: 'Misto', desc: 'Equilíbrio entre eras', Icon: IconMix },
  { id: 'novidades', label: 'Novidades', desc: 'Faixas mais recentes', Icon: IconNew },
]

const GENRE_ICONS: Record<GenreId, IconComp> = {
  trap: IconTrap,
  funk: IconFunk,
  rap: IconRap,
  pop: IconPop,
  rock: IconRock,
  eletronic: IconElectronic,
  rnb: IconRnb,
  indie: IconIndie,
}

const MOOD_ICONS: Record<MoodId, IconComp> = {
  focus: IconFocus,
  treino: IconWorkout,
  chill: IconChill,
  festa: IconParty,
  sad: IconSad,
  drive: IconDrive,
}

const TIME_ICONS: Record<TimeSlot, IconComp> = {
  manha: IconSun,
  tarde: IconAfternoon,
  noite: IconMoon,
  madrugada: IconLate,
}

const ENERGY_ICONS: Record<Energy, IconComp> = {
  baixa: IconEnergyLow,
  media: IconEnergyMid,
  alta: IconEnergyHigh,
}

export function SpotifyExperiment() {
  const [step, setStep] = useState<Step>(0)
  const [genre, setGenre] = useState<GenreId | null>(null)
  const [mood, setMood] = useState<MoodId | null>(null)
  const [time, setTime] = useState<TimeSlot | null>(null)
  const [energy, setEnergy] = useState<Energy | null>(null)
  const [discovery, setDiscovery] = useState<TasteProfile['discovery'] | null>(null)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<RankedTrack[] | null>(null)

  const progress = ((Math.min(step, 4) + (results ? 1 : 0)) / 5) * 100
  const ready = Boolean(genre && mood && time && energy && discovery)

  async function finish() {
    if (!genre || !mood || !time || !energy || !discovery) return
    setLoading(true)
    setResults(null)
    const { promise, resolve } = Promise.withResolvers<void>()
    setTimeout(resolve, 1100)
    await promise
    setResults(recommend({ genre, mood, time, energy, discovery }, 3))
    setLoading(false)
    setStep(5)
  }

  function restart() {
    setStep(0)
    setGenre(null)
    setMood(null)
    setTime(null)
    setEnergy(null)
    setDiscovery(null)
    setResults(null)
    setLoading(false)
  }

  const top = results?.[0]

  const title = useMemo(() => {
    if (loading) return 'Buscando faixa…'
    if (step === 5) return 'Sua faixa'
    if (step === 0) return 'Gênero'
    if (step === 1) return 'Clima'
    if (step === 2) return 'Horário'
    if (step === 3) return 'Energia'
    return 'Descoberta'
  }, [loading, step])

  const canContinue =
    (step === 0 && genre) ||
    (step === 1 && mood) ||
    (step === 2 && time) ||
    (step === 3 && energy) ||
    (step === 4 && discovery)

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 sm:gap-5">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Recomendação
          </h1>
          <p className="mt-1 text-sm text-muted">Algoritmo com faixas reais do Spotify</p>
        </div>
        {step > 0 || results ? (
          <button type="button" className="btn-ghost !px-3 !py-2" onClick={restart}>
            <IconReset size={16} />
            Recomeçar
          </button>
        ) : null}
      </header>

      <div className="h-1.5 overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full rounded-full bg-violet"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 140, damping: 22 }}
        />
      </div>

      <section className="card flex-1 p-4 sm:p-6">
        {loading ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 text-center">
            <span className="icon-badge !h-14 !w-14">
              <IconSpinner size={24} />
            </span>
            <p className="font-medium text-ink">Montando a recomendação…</p>
          </div>
        ) : step < 5 ? (
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              {step + 1} / 5
            </p>
            <h2 className="mt-1 text-xl font-semibold text-ink sm:text-2xl">{title}</h2>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {step === 0 &&
                GENRES.map((g) => {
                  const Icon = GENRE_ICONS[g.id]
                  return (
                    <button
                      key={g.id}
                      type="button"
                      className="chip"
                      data-active={genre === g.id}
                      onClick={() => setGenre(g.id)}
                    >
                      <span className="icon-badge !h-10 !w-10">
                        <Icon size={18} />
                      </span>
                      <span>
                        <span className="block text-ink">{g.label}</span>
                        <span className="block text-xs font-normal text-muted">{g.blurb}</span>
                      </span>
                    </button>
                  )
                })}

              {step === 1 &&
                MOODS.map((m) => {
                  const Icon = MOOD_ICONS[m.id]
                  return (
                    <button
                      key={m.id}
                      type="button"
                      className="chip"
                      data-active={mood === m.id}
                      onClick={() => setMood(m.id)}
                    >
                      <span className="icon-badge !h-10 !w-10">
                        <Icon size={18} />
                      </span>
                      <span className="text-ink">{m.label}</span>
                    </button>
                  )
                })}

              {step === 2 &&
                TIMES.map((t) => {
                  const Icon = TIME_ICONS[t.id]
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className="chip"
                      data-active={time === t.id}
                      onClick={() => setTime(t.id)}
                    >
                      <span className="icon-badge !h-10 !w-10">
                        <Icon size={18} />
                      </span>
                      <span>
                        <span className="block text-ink">{t.label}</span>
                        <span className="block font-mono text-[11px] font-normal text-muted">
                          {t.range}
                        </span>
                      </span>
                    </button>
                  )
                })}

              {step === 3 &&
                ENERGIES.map((e) => {
                  const Icon = ENERGY_ICONS[e.id]
                  return (
                    <button
                      key={e.id}
                      type="button"
                      className="chip sm:col-span-2"
                      data-active={energy === e.id}
                      onClick={() => setEnergy(e.id)}
                    >
                      <span className="icon-badge !h-10 !w-10">
                        <Icon size={18} />
                      </span>
                      <span>
                        <span className="block text-ink">{e.label}</span>
                        <span className="block text-xs font-normal text-muted">{e.desc}</span>
                      </span>
                    </button>
                  )
                })}

              {step === 4 &&
                DISCOVERY.map((d) => {
                  const Icon = d.Icon
                  return (
                    <button
                      key={d.id}
                      type="button"
                      className="chip sm:col-span-2"
                      data-active={discovery === d.id}
                      onClick={() => setDiscovery(d.id)}
                    >
                      <span className="icon-badge !h-10 !w-10">
                        <Icon size={18} />
                      </span>
                      <span>
                        <span className="block text-ink">{d.label}</span>
                        <span className="block text-xs font-normal text-muted">{d.desc}</span>
                      </span>
                    </button>
                  )
                })}
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {step > 0 && (
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setStep((s) => (s - 1) as Step)}
                >
                  Voltar
                </button>
              )}
              {step < 4 ? (
                <button
                  type="button"
                  className="btn-primary"
                  disabled={!canContinue}
                  onClick={() => setStep((s) => (s + 1) as Step)}
                >
                  Continuar
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-primary"
                  disabled={!ready}
                  onClick={finish}
                >
                  <IconMusic size={16} />
                  Ver recomendação
                </button>
              )}
            </div>
          </div>
        ) : (
          top && <ResultView top={top} rest={results?.slice(1) ?? []} onRestart={restart} />
        )}
      </section>
    </div>
  )
}

function ResultView({
  top,
  rest,
  onRestart,
}: {
  top: RankedTrack
  rest: RankedTrack[]
  onRestart: () => void
}) {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet">
          Match · score {Math.round(top.score)}
        </p>
        <h2 className="mt-1 text-xl font-semibold text-ink sm:text-2xl">Sua faixa</h2>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-soft via-surface to-surface">
        <div className="flex flex-col gap-5 p-4 sm:flex-row sm:p-5">
          <div className="relative mx-auto shrink-0 sm:mx-0">
            <div className="absolute -inset-2 rounded-2xl bg-violet/15 blur-xl" />
            <img
              src={top.track.cover}
              alt={`Capa de ${top.track.title}`}
              className="relative h-44 w-44 rounded-2xl object-cover shadow-lg ring-1 ring-line sm:h-48 sm:w-48"
            />
          </div>

          <div className="min-w-0 flex-1 text-center sm:text-left">
            <h3 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              {top.track.title}
            </h3>
            <p className="mt-1 text-base text-muted">{top.track.artist}</p>
            <p className="mt-2 font-mono text-xs text-muted">
              {top.track.album} · {top.track.year} · {top.track.bpm} BPM
            </p>
            <p className="mt-3 text-sm text-ink/80">{top.track.previewHint}</p>

            <ul className="mt-4 space-y-1.5 text-left text-sm text-muted">
              {top.reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2">
                  <span className="mt-0.5 text-mint">✓</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>

            <a
              href={top.track.spotifyUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-5 inline-flex w-full sm:w-auto"
            >
              <IconSpotify size={18} />
              Ouvir no Spotify
              <IconExternal size={14} />
            </a>
          </div>
        </div>
      </div>

      {rest.length > 0 && (
        <div>
          <p className="mb-3 text-sm font-medium text-muted">Também combinam</p>
          <div className="grid gap-2">
            {rest.map((item, idx) => (
              <a
                key={item.track.id}
                href={item.track.spotifyUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-xl border border-line bg-surface p-2.5 transition hover:border-violet/35 hover:bg-soft"
              >
                <img
                  src={item.track.cover}
                  alt=""
                  className="h-14 w-14 rounded-lg object-cover"
                  loading="lazy"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-ink">
                    {idx + 2}. {item.track.title}
                  </p>
                  <p className="truncate text-sm text-muted">{item.track.artist}</p>
                </div>
                <span className="font-mono text-xs text-violet">{Math.round(item.score)}</span>
              </a>
            ))}
          </div>
        </div>
      )}

      <button type="button" className="btn-ghost self-start" onClick={onRestart}>
        <IconReset size={16} />
        Nova busca
      </button>
    </div>
  )
}
