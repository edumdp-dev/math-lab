import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import {
  Clock3,
  ExternalLink,
  Flame,
  Headphones,
  Loader2,
  Music2,
  Sparkles,
  Wand2,
} from 'lucide-react'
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

type Step = 0 | 1 | 2 | 3 | 4 | 5

const DISCOVERY = [
  { id: 'classicos' as const, label: 'Clássicos', desc: 'Hits que já provaram valor' },
  { id: 'misto' as const, label: 'Misto', desc: 'Equilíbrio entre eras' },
  { id: 'novidades' as const, label: 'Novidades', desc: 'Faixas mais recentes' },
]

export function SpotifyExperiment() {
  const [step, setStep] = useState<Step>(0)
  const [genre, setGenre] = useState<GenreId | null>(null)
  const [mood, setMood] = useState<MoodId | null>(null)
  const [time, setTime] = useState<TimeSlot | null>(null)
  const [energy, setEnergy] = useState<Energy | null>(null)
  const [discovery, setDiscovery] = useState<TasteProfile['discovery'] | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadMsg, setLoadMsg] = useState('')
  const [results, setResults] = useState<RankedTrack[] | null>(null)

  const progress = ((step + (results ? 1 : 0)) / 6) * 100

  const profileReady = genre && mood && time && energy && discovery

  async function finish() {
    if (!genre || !mood || !time || !energy || !discovery) return
    setLoading(true)
    setResults(null)

    const msgs = [
      'Lendo sinais de gosto…',
      'Cruzando gênero × horário × energia…',
      'Consultando catálogo com capas reais…',
      'Ranqueando candidatos…',
      'Afinando a faixa perfeita…',
    ]
    for (const m of msgs) {
      setLoadMsg(m)
      const { promise, resolve } = Promise.withResolvers<void>()
      setTimeout(resolve, 420 + Math.random() * 280)
      await promise
    }

    const ranked = recommend({ genre, mood, time, energy, discovery }, 3)
    setResults(ranked)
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

  const stepTitle = useMemo(() => {
    switch (step) {
      case 0:
        return 'Que tipo de música te puxa agora?'
      case 1:
        return 'Qual o clima da sessão?'
      case 2:
        return 'Em que horário você mais escuta?'
      case 3:
        return 'Quanto de energia na faixa?'
      case 4:
        return 'Prefere clássicos ou novidade?'
      default:
        return 'Sua trilha perfeita'
    }
  }, [step])

  return (
    <div className="flex flex-1 flex-col gap-6">
      <header className="glass rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lilac/50">
              experimento 02
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Recomendação de Algoritmo
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-lilac/70">
              Um questionário curto no espírito do Spotify Discover — mas com score
              transparente, thumbs oficiais e link direto pra ouvir.
            </p>
          </div>
          <span className="grid h-12 w-12 place-items-center rounded-2xl border border-mint/30 bg-mint/10">
            <Headphones className="h-5 w-5 text-mint" />
          </span>
        </div>

        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-lilac/45">
            <span>progresso do perfil</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-void/70">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet via-orchid to-glow"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            />
          </div>
        </div>
      </header>

      <div className="grid flex-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
          {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex min-h-[360px] flex-col items-center justify-center text-center"
              >
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-full bg-orchid/40 blur-2xl" />
                  <div className="relative grid h-24 w-24 place-items-center rounded-full border border-orchid/40 bg-grape/80">
                    <Loader2 className="h-10 w-10 animate-spin text-orchid" />
                  </div>
                </div>
                <p className="font-display text-xl font-bold text-white">Motor em execução</p>
                <p className="mt-2 font-mono text-sm text-lilac/70">{loadMsg}</p>
                <div className="mt-8 flex gap-2">
                  {[0, 1, 2, 3].map((i) => (
                    <motion.span
                      key={i}
                      className="h-2 w-2 rounded-full bg-orchid"
                      animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                      transition={{ repeat: Infinity, duration: 1, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </motion.div>
            ) : step < 5 ? (
              <div key={step}>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lilac/50">
                  etapa 0{step + 1} / 05
                </p>
                <h2 className="mt-2 font-serif text-3xl text-white sm:text-4xl">{stepTitle}</h2>

                <div className="mt-8">
                  {step === 0 && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {GENRES.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          className="chip !rounded-2xl !px-4 !py-4 text-left"
                          data-active={genre === g.id}
                          onClick={() => setGenre(g.id)}
                        >
                          <span className="text-xl">{g.emoji}</span>
                          <span>
                            <span className="block font-display font-bold text-white">
                              {g.label}
                            </span>
                            <span className="block text-xs font-normal text-lilac/60">
                              {g.blurb}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 1 && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {MOODS.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          className="chip !justify-start !rounded-2xl !px-4 !py-4"
                          data-active={mood === m.id}
                          onClick={() => setMood(m.id)}
                        >
                          <span className="text-xl">{m.emoji}</span>
                          <span className="font-display font-bold text-white">{m.label}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 2 && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {TIMES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          className="chip !justify-start !rounded-2xl !px-4 !py-4"
                          data-active={time === t.id}
                          onClick={() => setTime(t.id)}
                        >
                          <Clock3 className="h-5 w-5 text-orchid" />
                          <span>
                            <span className="block font-display font-bold text-white">
                              {t.label}
                            </span>
                            <span className="block font-mono text-[11px] font-normal text-lilac/55">
                              {t.range}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 3 && (
                    <div className="grid gap-3">
                      {ENERGIES.map((e) => (
                        <button
                          key={e.id}
                          type="button"
                          className="chip !justify-start !rounded-2xl !px-5 !py-4"
                          data-active={energy === e.id}
                          onClick={() => setEnergy(e.id)}
                        >
                          <Flame
                            className={`h-5 w-5 ${
                              e.id === 'alta'
                                ? 'text-amber'
                                : e.id === 'media'
                                  ? 'text-orchid'
                                  : 'text-lilac'
                            }`}
                          />
                          <span>
                            <span className="block font-display font-bold text-white">
                              {e.label}
                            </span>
                            <span className="block text-xs font-normal text-lilac/60">
                              {e.desc}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {step === 4 && (
                    <div className="grid gap-3">
                      {DISCOVERY.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          className="chip !justify-start !rounded-2xl !px-5 !py-4"
                          data-active={discovery === d.id}
                          onClick={() => setDiscovery(d.id)}
                        >
                          <Sparkles className="h-5 w-5 text-mint" />
                          <span>
                            <span className="block font-display font-bold text-white">
                              {d.label}
                            </span>
                            <span className="block text-xs font-normal text-lilac/60">
                              {d.desc}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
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
                      disabled={
                        (step === 0 && !genre) ||
                        (step === 1 && !mood) ||
                        (step === 2 && !time) ||
                        (step === 3 && !energy)
                      }
                      onClick={() => setStep((s) => (s + 1) as Step)}
                    >
                      Continuar
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn-primary"
                      disabled={!profileReady}
                      onClick={finish}
                    >
                      <Wand2 className="h-4 w-4" />
                      Revelar música perfeita
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div key="results">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mint">
                  match encontrado
                </p>
                <h2 className="mt-2 font-serif text-3xl text-white sm:text-4xl">
                  Sua trilha perfeita
                </h2>

                {top && (
                  <div className="mt-6 overflow-hidden rounded-3xl border border-orchid/30 bg-gradient-to-br from-grape/80 to-void/90">
                    <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
                      <div className="relative mx-auto shrink-0 sm:mx-0">
                        <div className="absolute -inset-3 rounded-2xl bg-orchid/30 blur-xl" />
                        <img
                          src={top.track.cover}
                          alt={`Capa de ${top.track.title}`}
                          className="relative h-40 w-40 rounded-2xl object-cover shadow-2xl sm:h-44 sm:w-44"
                          loading="eager"
                        />
                      </div>
                      <div className="min-w-0 flex-1 text-center sm:text-left">
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-orchid">
                          #1 · score {Math.round(top.score)}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                          {top.track.title}
                        </h3>
                        <p className="mt-1 text-lilac/80">{top.track.artist}</p>
                        <p className="mt-1 font-mono text-xs text-lilac/50">
                          {top.track.album} · {top.track.year} · {top.track.bpm} BPM
                        </p>
                        <p className="mt-3 text-sm text-lilac/70">{top.track.previewHint}</p>
                        <ul className="mt-3 space-y-1 text-left text-xs text-lilac/60">
                          {top.reasons.map((r) => (
                            <li key={r} className="flex gap-2">
                              <span className="text-mint">✓</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                        <a
                          href={top.track.spotifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-primary mt-5 inline-flex"
                        >
                          <Music2 className="h-4 w-4" />
                          Abrir no Spotify
                          <ExternalLink className="h-3.5 w-3.5 opacity-80" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                {results && results.length > 1 && (
                  <div className="mt-6">
                    <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-lilac/50">
                      também combinam com você
                    </p>
                    <div className="grid gap-3">
                      {results.slice(1).map((item, idx) => (
                        <a
                          key={item.track.id}
                          href={item.track.spotifyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="glass-soft flex items-center gap-3 rounded-2xl p-3 transition hover:border-orchid/40"
                        >
                          <img
                            src={item.track.cover}
                            alt=""
                            className="h-14 w-14 rounded-xl object-cover"
                            loading="lazy"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-display font-bold text-white">
                              #{idx + 2} · {item.track.title}
                            </p>
                            <p className="truncate text-sm text-lilac/65">{item.track.artist}</p>
                          </div>
                          <span className="font-mono text-xs text-lilac/45">
                            {Math.round(item.score)}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <button type="button" className="btn-ghost mt-6" onClick={restart}>
                  Refazer questionário
                </button>
              </div>
            )}
        </section>

        <aside className="flex flex-col gap-4">
          <div className="glass rounded-3xl p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lilac/50">
              perfil coletado
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <Row label="Gênero" value={GENRES.find((g) => g.id === genre)?.label} />
              <Row label="Clima" value={MOODS.find((m) => m.id === mood)?.label} />
              <Row label="Horário" value={TIMES.find((t) => t.id === time)?.label} />
              <Row label="Energia" value={ENERGIES.find((e) => e.id === energy)?.label} />
              <Row
                label="Descoberta"
                value={DISCOVERY.find((d) => d.id === discovery)?.label}
              />
            </dl>
          </div>

          <div className="glass relative overflow-hidden rounded-3xl p-5">
            <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-glow/20 blur-2xl" />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lilac/50">
              como o score funciona
            </p>
            <ul className="mt-3 space-y-2 text-sm text-lilac/70">
              <li>+40 gênero exato</li>
              <li>+28 clima / mood</li>
              <li>+20 energia</li>
              <li>+18 horário habitual</li>
              <li>+10 viés de era (clássicos/novidades)</li>
            </ul>
            <p className="mt-4 text-xs leading-relaxed text-lilac/45">
              Capas via iTunes Artwork CDN. Links abrem a faixa real no Spotify Web /
              app.
            </p>
          </div>

          {top && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-soft hidden overflow-hidden rounded-3xl lg:block"
            >
              <img
                src={top.track.cover}
                alt=""
                className="aspect-square w-full object-cover opacity-90"
              />
            </motion.div>
          )}
        </aside>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-lilac/10 pb-2 last:border-0">
      <dt className="text-lilac/50">{label}</dt>
      <dd className="font-display font-semibold text-white">{value ?? '—'}</dd>
    </div>
  )
}
