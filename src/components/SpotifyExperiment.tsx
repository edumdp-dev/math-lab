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
  IconRomance,
  IconSad,
  IconSleep,
  IconSpinner,
  IconSpotify,
  IconStudy,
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
  estudo: IconStudy,
  romance: IconRomance,
  dormir: IconSleep,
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

function spotifyEmbedUrl(openUrl: string) {
  return openUrl.replace('open.spotify.com/', 'open.spotify.com/embed/')
}

const STEP_LABELS = ['Gênero', 'Clima', 'Horário', 'Energia', 'Era']

function toggleInList<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((x) => x !== value) : [...list, value]
}

export function SpotifyExperiment() {
  const [step, setStep] = useState<Step>(0)
  const [genres, setGenres] = useState<GenreId[]>([])
  const [moods, setMoods] = useState<MoodId[]>([])
  const [time, setTime] = useState<TimeSlot | null>(null)
  const [energy, setEnergy] = useState<Energy | null>(null)
  const [discovery, setDiscovery] = useState<TasteProfile['discovery'] | null>(null)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<RankedTrack[] | null>(null)

  const ready = genres.length > 0 && moods.length > 0 && time && energy && discovery
  const top = results?.[0]

  async function finish() {
    if (!time || !energy || !discovery || genres.length === 0 || moods.length === 0) return
    setLoading(true)
    setResults(null)
    const { promise, resolve } = Promise.withResolvers<void>()
    setTimeout(resolve, 1000)
    await promise
    setResults(recommend({ genres, moods, time, energy, discovery }, 3))
    setLoading(false)
    setStep(5)
  }

  function restart() {
    setStep(0)
    setGenres([])
    setMoods([])
    setTime(null)
    setEnergy(null)
    setDiscovery(null)
    setResults(null)
    setLoading(false)
  }

  const title = useMemo(() => {
    if (loading) return 'Buscando faixa…'
    if (step === 5) return 'Sua faixa'
    if (step === 0) return 'Quais gêneros puxam você?'
    if (step === 1) return 'Quais climas combinam?'
    if (step === 2) return 'Em que horário você escuta?'
    if (step === 3) return 'Quanto de energia?'
    return 'Clássicos ou novidade?'
  }, [loading, step])

  const canContinue =
    (step === 0 && genres.length > 0) ||
    (step === 1 && moods.length > 0) ||
    (step === 2 && time) ||
    (step === 3 && energy) ||
    (step === 4 && discovery)

  const profile = [
    {
      label: 'Gênero',
      value:
        genres.length > 0
          ? genres.map((id) => GENRES.find((g) => g.id === id)?.label ?? id).join(', ')
          : undefined,
    },
    {
      label: 'Clima',
      value:
        moods.length > 0
          ? moods.map((id) => MOODS.find((m) => m.id === id)?.label ?? id).join(', ')
          : undefined,
    },
    { label: 'Horário', value: TIMES.find((t) => t.id === time)?.label },
    { label: 'Energia', value: ENERGIES.find((e) => e.id === energy)?.label },
    { label: 'Era', value: DISCOVERY.find((d) => d.id === discovery)?.label },
  ]

  return (
    <div className="flex flex-1 flex-col gap-5 lg:gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet">
            experimento · 02
          </p>
          <h1 className="mt-1 font-serif text-4xl text-ink sm:text-5xl">
            Recomendação de Algoritmo
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Multi-seleção de gosto, score transparente e player embutido do Spotify.
          </p>
        </div>
        {step > 0 || results ? (
          <button type="button" className="btn-ghost" onClick={restart}>
            <IconReset size={16} />
            Recomeçar
          </button>
        ) : null}
      </header>

      <div className="flex flex-wrap items-center gap-2">
        {STEP_LABELS.map((label, i) => (
          <button
            key={label}
            type="button"
            onClick={() => i < step && setStep(i as Step)}
            className="group flex items-center gap-2"
            title={label}
          >
            <span
              className="step-dot"
              data-state={i < step ? 'done' : i === step ? 'active' : 'todo'}
            />
            <span
              className={`hidden font-mono text-[10px] uppercase tracking-[0.14em] sm:inline ${
                i === step ? 'text-violet' : 'text-muted/70'
              }`}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      <div className="grid flex-1 gap-5 xl:grid-cols-12">
        <section className="card flex min-h-[28rem] flex-col p-5 sm:p-7 xl:col-span-8">
          {loading ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 py-24 text-center">
              <span className="icon-badge !h-16 !w-16">
                <IconSpinner size={28} />
              </span>
              <p className="font-serif text-3xl text-ink">Montando a recomendação…</p>
              <p className="text-sm text-muted">Cruzando gênero, horário e energia</p>
            </div>
          ) : step < 5 ? (
            <div key={step} className="step-in flex flex-1 flex-col">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                    etapa {step + 1} / 5
                  </p>
                  <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">{title}</h2>
                </div>
                {(step === 0 || step === 1) && (
                  <p className="rounded-full bg-soft px-3 py-1 font-mono text-[11px] text-violet">
                    multi-seleção · {step === 0 ? genres.length : moods.length} escolhido
                    {(step === 0 ? genres.length : moods.length) === 1 ? '' : 's'}
                  </p>
                )}
              </div>

              <div
                className={`mt-6 grid gap-3 ${
                  step === 0
                    ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
                    : step === 1
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : step === 2
                        ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                        : 'grid-cols-1 sm:grid-cols-3'
                }`}
              >
                {step === 0 &&
                  GENRES.map((g) => {
                    const Icon = GENRE_ICONS[g.id]
                    return (
                      <Choice
                        key={g.id}
                        active={genres.includes(g.id)}
                        onClick={() => setGenres((prev) => toggleInList(prev, g.id))}
                        title={g.label}
                        subtitle={g.blurb}
                        Icon={Icon}
                      />
                    )
                  })}

                {step === 1 &&
                  MOODS.map((m) => {
                    const Icon = MOOD_ICONS[m.id]
                    return (
                      <Choice
                        key={m.id}
                        active={moods.includes(m.id)}
                        onClick={() => setMoods((prev) => toggleInList(prev, m.id))}
                        title={m.label}
                        Icon={Icon}
                      />
                    )
                  })}

                {step === 2 &&
                  TIMES.map((t) => {
                    const Icon = TIME_ICONS[t.id]
                    return (
                      <Choice
                        key={t.id}
                        active={time === t.id}
                        onClick={() => setTime(t.id)}
                        title={t.label}
                        subtitle={t.range}
                        Icon={Icon}
                      />
                    )
                  })}

                {step === 3 &&
                  ENERGIES.map((e) => {
                    const Icon = ENERGY_ICONS[e.id]
                    return (
                      <Choice
                        key={e.id}
                        active={energy === e.id}
                        onClick={() => setEnergy(e.id)}
                        title={e.label}
                        subtitle={e.desc}
                        Icon={Icon}
                      />
                    )
                  })}

                {step === 4 &&
                  DISCOVERY.map((d) => {
                    const Icon = d.Icon
                    return (
                      <Choice
                        key={d.id}
                        active={discovery === d.id}
                        onClick={() => setDiscovery(d.id)}
                        title={d.label}
                        subtitle={d.desc}
                        Icon={Icon}
                      />
                    )
                  })}
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-8">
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

        <aside className="flex flex-col gap-4 xl:col-span-4">
          <div className="card p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              perfil coletado
            </p>
            <dl className="mt-4 space-y-3">
              {profile.map((row) => (
                <div
                  key={row.label}
                  className="flex items-start justify-between gap-3 border-b border-line pb-2 last:border-0 last:pb-0"
                >
                  <dt className="text-sm text-muted">{row.label}</dt>
                  <dd className="max-w-[60%] text-right text-sm font-semibold text-ink">
                    {row.value ?? '—'}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              como o score funciona
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li className="flex justify-between">
                <span>Gênero</span>
                <span className="font-mono text-violet">+40</span>
              </li>
              <li className="flex justify-between">
                <span>Clima</span>
                <span className="font-mono text-violet">+28</span>
              </li>
              <li className="flex justify-between">
                <span>Energia</span>
                <span className="font-mono text-violet">+20</span>
              </li>
              <li className="flex justify-between">
                <span>Horário</span>
                <span className="font-mono text-violet">+18</span>
              </li>
              <li className="flex justify-between">
                <span>Viés de era</span>
                <span className="font-mono text-violet">+10</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Choice({
  active,
  onClick,
  title,
  subtitle,
  Icon,
}: {
  active: boolean
  onClick: () => void
  title: string
  subtitle?: string
  Icon: IconComp
}) {
  return (
    <button type="button" className="chip" data-active={active} onClick={onClick}>
      <span className="icon-badge !h-12 !w-12">
        <Icon size={22} />
      </span>
      <span className="min-w-0">
        <span className="block text-base text-ink">{title}</span>
        {subtitle ? (
          <span className="mt-0.5 block text-xs font-normal leading-snug text-muted">
            {subtitle}
          </span>
        ) : null}
      </span>
    </button>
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
  const embed = spotifyEmbedUrl(top.track.spotifyUrl)

  return (
    <div className="step-in flex flex-col gap-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet">
          Match · score {Math.round(top.score)}
        </p>
        <h2 className="mt-1 font-serif text-3xl text-ink sm:text-4xl">Sua faixa</h2>
      </div>

      <div className="overflow-hidden rounded-3xl bg-plum text-white shadow-[0_30px_60px_-30px_rgba(36,17,66,0.8)]">
        <div className="grid gap-0 lg:grid-cols-[240px_1fr]">
          <div className="p-5 sm:p-6">
            <div className="cover-glow cover-glow-animated">
              <img
                src={top.track.cover}
                alt={`Capa de ${top.track.title}`}
                className="aspect-square w-full rounded-[1.15rem] object-cover"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-center p-5 pt-0 sm:p-6 lg:pt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-orchid">
              faixa perfeita
            </p>
            <h3 className="mt-1 font-serif text-3xl leading-tight sm:text-4xl">
              {top.track.title}
            </h3>
            <p className="mt-1 text-white/70">{top.track.artist}</p>
            <p className="mt-2 font-mono text-xs text-white/45">
              {top.track.album} · {top.track.year} · {top.track.bpm} BPM
            </p>
            <p className="mt-3 text-sm text-white/75">{top.track.previewHint}</p>

            <ul className="mt-4 space-y-1.5 text-sm text-white/65">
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
              className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
            >
              <IconSpotify size={18} />
              Abrir no app
              <IconExternal size={14} />
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 bg-black/25 p-3 sm:p-4">
          <iframe
            title={`Spotify · ${top.track.title}`}
            src={`${embed}?utm_source=generator&theme=0`}
            className="spotify-embed"
            height={152}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </div>

      {rest.length > 0 && (
        <div>
          <p className="mb-3 text-sm font-medium text-muted">Também combinam</p>
          <div className="grid gap-3 md:grid-cols-2">
            {rest.map((item, idx) => (
              <div
                key={item.track.id}
                className="overflow-hidden rounded-2xl border border-line bg-surface"
              >
                <div className="flex items-center gap-3 p-3">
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
                </div>
                <div className="border-t border-line p-2">
                  <iframe
                    title={`Spotify · ${item.track.title}`}
                    src={`${spotifyEmbedUrl(item.track.spotifyUrl)}?utm_source=generator&theme=0`}
                    className="spotify-embed !min-h-[80px]"
                    height={80}
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                  />
                </div>
              </div>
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
