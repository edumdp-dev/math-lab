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

function spotifyEmbedUrl(openUrl: string) {
  // https://open.spotify.com/track/ID -> embed/track/ID
  return openUrl.replace('open.spotify.com/', 'open.spotify.com/embed/')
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
  const top = results?.[0]

  async function finish() {
    if (!genre || !mood || !time || !energy || !discovery) return
    setLoading(true)
    setResults(null)
    const { promise, resolve } = Promise.withResolvers<void>()
    setTimeout(resolve, 1000)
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

  const title = useMemo(() => {
    if (loading) return 'Buscando faixa…'
    if (step === 5) return 'Sua faixa'
    if (step === 0) return 'Qual gênero puxa você?'
    if (step === 1) return 'Qual o clima?'
    if (step === 2) return 'Em que horário você escuta?'
    if (step === 3) return 'Quanto de energia?'
    return 'Clássicos ou novidade?'
  }, [loading, step])

  const canContinue =
    (step === 0 && genre) ||
    (step === 1 && mood) ||
    (step === 2 && time) ||
    (step === 3 && energy) ||
    (step === 4 && discovery)

  const profile = [
    { label: 'Gênero', value: GENRES.find((g) => g.id === genre)?.label },
    { label: 'Clima', value: MOODS.find((m) => m.id === mood)?.label },
    { label: 'Horário', value: TIMES.find((t) => t.id === time)?.label },
    { label: 'Energia', value: ENERGIES.find((e) => e.id === energy)?.label },
    { label: 'Era', value: DISCOVERY.find((d) => d.id === discovery)?.label },
  ]

  return (
    <div className="flex flex-1 flex-col gap-5 lg:gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet">
            experimento
          </p>
          <h1 className="mt-1 font-serif text-4xl text-ink sm:text-5xl">
            Recomendação de Algoritmo
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Questionário curto, score transparente e player embutido do Spotify.
          </p>
        </div>
        {step > 0 || results ? (
          <button type="button" className="btn-ghost" onClick={restart}>
            <IconReset size={16} />
            Recomeçar
          </button>
        ) : null}
      </header>

      <div className="h-1.5 overflow-hidden rounded-full bg-line">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-orchid to-violet"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 140, damping: 22 }}
        />
      </div>

      <div className="grid flex-1 gap-5 xl:grid-cols-[1.35fr_0.75fr]">
        <section className="card min-h-[28rem] p-5 sm:p-7">
          {loading ? (
            <div className="flex min-h-[24rem] flex-col items-center justify-center gap-3 text-center">
              <span className="icon-badge !h-16 !w-16">
                <IconSpinner size={28} />
              </span>
              <p className="font-serif text-2xl text-ink">Montando a recomendação…</p>
              <p className="text-sm text-muted">Cruzando gênero, horário e energia</p>
            </div>
          ) : step < 5 ? (
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                etapa {step + 1} / 5
              </p>
              <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">{title}</h2>

              <div
                className={`mt-6 grid gap-3 ${
                  step === 0
                    ? 'sm:grid-cols-2 xl:grid-cols-4'
                    : step === 1 || step === 2
                      ? 'sm:grid-cols-2 lg:grid-cols-3'
                      : 'sm:grid-cols-1 lg:grid-cols-3'
                }`}
              >
                {step === 0 &&
                  GENRES.map((g) => {
                    const Icon = GENRE_ICONS[g.id]
                    return (
                      <Choice
                        key={g.id}
                        active={genre === g.id}
                        onClick={() => setGenre(g.id)}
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
                        active={mood === m.id}
                        onClick={() => setMood(m.id)}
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

              <div className="mt-8 flex flex-wrap gap-3">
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

        <aside className="flex flex-col gap-4">
          <div className="card p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              perfil coletado
            </p>
            <dl className="mt-4 space-y-3">
              {profile.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 border-b border-line pb-2 last:border-0 last:pb-0"
                >
                  <dt className="text-sm text-muted">{row.label}</dt>
                  <dd className="text-sm font-semibold text-ink">{row.value ?? '—'}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="card p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              como o score funciona
            </p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>+40 gênero</li>
              <li>+28 clima</li>
              <li>+20 energia</li>
              <li>+18 horário</li>
              <li>+10 viés de era</li>
            </ul>
          </div>

          {top ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="card overflow-hidden p-3"
            >
              <img
                src={top.track.cover}
                alt=""
                className="aspect-square w-full rounded-xl object-cover"
              />
            </motion.div>
          ) : null}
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
      <span className="icon-badge !h-11 !w-11">
        <Icon size={20} />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-ink">{title}</span>
        {subtitle ? (
          <span className="mt-0.5 block text-xs font-normal text-muted">{subtitle}</span>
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
    <div className="flex flex-col gap-6">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet">
          Match · score {Math.round(top.score)}
        </p>
        <h2 className="mt-1 font-serif text-3xl text-ink sm:text-4xl">Sua faixa</h2>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-soft via-surface to-surface">
        <div className="grid gap-0 lg:grid-cols-[220px_1fr]">
          <div className="bg-paper p-4 sm:p-5">
            <img
              src={top.track.cover}
              alt={`Capa de ${top.track.title}`}
              className="aspect-square w-full rounded-xl object-cover shadow-md ring-1 ring-line"
            />
          </div>

          <div className="flex min-w-0 flex-col justify-center p-5 sm:p-6">
            <h3 className="font-serif text-3xl leading-tight text-ink sm:text-4xl">
              {top.track.title}
            </h3>
            <p className="mt-1 text-base text-muted">{top.track.artist}</p>
            <p className="mt-2 font-mono text-xs text-muted">
              {top.track.album} · {top.track.year} · {top.track.bpm} BPM
            </p>
            <p className="mt-3 text-sm text-ink/80">{top.track.previewHint}</p>

            <ul className="mt-4 space-y-1.5 text-sm text-muted">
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
              className="btn-ghost mt-5 inline-flex w-fit"
            >
              <IconSpotify size={18} />
              Abrir no app
              <IconExternal size={14} />
            </a>
          </div>
        </div>

        <div className="border-t border-line p-3 sm:p-4">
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
