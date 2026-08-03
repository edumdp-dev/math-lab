import { AnimatePresence, motion, useMotionValue, animate } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  Check,
  Copy,
  Dices,
  Loader2,
  Lock,
  LockOpen,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { caesarDecrypt, caesarEncrypt } from '../lib/caesar'

type Phase = 'idle' | 'spinning' | 'loading' | 'done'

const K_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const ITEM_H = 64

export function CaesarExperiment() {
  const [k, setK] = useState(3)
  const [phrase, setPhrase] = useState('Seja bem vindo ao laboratorio')
  const [phase, setPhase] = useState<Phase>('idle')
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)
  const [statusLine, setStatusLine] = useState('Aguardando entrada do operador…')
  const y = useMotionValue(-ITEM_H * 2) // center on k=3 initially (index 2)
  const spinLock = useRef(false)

  const looped = useMemo(() => {
    const copies: number[] = []
    for (let c = 0; c < 12; c++) copies.push(...K_VALUES)
    return copies
  }, [])

  // keep roulette visually aligned with k when idle
  useEffect(() => {
    if (phase !== 'idle' && phase !== 'done') return
    const idxInFirst = K_VALUES.indexOf(k)
    // park on middle copy block
    const base = K_VALUES.length * 5 + idxInFirst
    y.set(-base * ITEM_H + ITEM_H * 1) // +1 because viewport shows 3 rows, center is 2nd
  }, [k, phase, y])

  async function spinRoulette() {
    if (spinLock.current) return
    spinLock.current = true
    setPhase('spinning')
    setResult('')
    setStatusLine('Roleta quântica em movimento…')

    const targetK = 1 + Math.floor(Math.random() * 9)
    const idxInFirst = K_VALUES.indexOf(targetK)
    // land deep in the strip for a long spin
    const landIndex = K_VALUES.length * 9 + idxInFirst
    const targetY = -landIndex * ITEM_H + ITEM_H

    await animate(y, targetY, {
      duration: 2.6,
      ease: [0.12, 0.8, 0.12, 1],
    })

    setK(targetK)
    setStatusLine(`Deslocamento travado em k = ${targetK}`)
    setPhase('idle')
    spinLock.current = false
  }

  async function runProcess(nextMode: 'encrypt' | 'decrypt') {
    if (!phrase.trim() || spinLock.current) return
    setMode(nextMode)
    setPhase('loading')
    setCopied(false)
    setResult('')

    const steps =
      nextMode === 'encrypt'
        ? [
            'Normalizando alfabeto latino…',
            `Aplicando deslocamento +${k} em cada glifo…`,
            'Embaralhando buffer de saída…',
            'Selando payload criptografado…',
          ]
        : [
            'Lendo ciphertext no buffer…',
            `Revertendo deslocamento −${k}…`,
            'Restaurando espaços e pontuação…',
            'Liberando plaintext…',
          ]

    for (const step of steps) {
      setStatusLine(step)
      await wait(480 + Math.random() * 220)
    }

    const out =
      nextMode === 'encrypt' ? caesarEncrypt(phrase, k) : caesarDecrypt(phrase, k)
    setResult(out)
    setStatusLine(nextMode === 'encrypt' ? 'Criptografia concluída.' : 'Texto restaurado.')
    setPhase('done')
  }

  async function copyResult() {
    if (!result) return
    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setStatusLine('Não foi possível copiar — selecione o texto manualmente.')
    }
  }

  function reset() {
    setPhase('idle')
    setResult('')
    setCopied(false)
    setStatusLine('Aguardando entrada do operador…')
  }

  return (
    <div className="grid flex-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="glass rounded-3xl p-6 sm:p-8">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lilac/50">
              experimento 01
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-white sm:text-4xl">
              Cifra de César
            </h1>
            <p className="mt-2 max-w-md text-sm text-lilac/70">
              Cada letra caminha <span className="text-orchid">k</span> posições no
              alfabeto. A roleta escolhe o segredo; o laboratório faz o resto.
            </p>
          </div>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-orchid/30 bg-orchid/15">
            <Lock className="h-5 w-5 text-orchid" />
          </span>
        </div>

        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <label className="font-mono text-[11px] uppercase tracking-[0.18em] text-lilac/55">
              Deslocamento k
            </label>
            <span className="rounded-full border border-amber/30 bg-amber/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-amber">
              k = {k}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-lilac/15 bg-void/60 scanlines">
            {/* center highlight */}
            <div className="pointer-events-none absolute inset-x-3 top-1/2 z-10 h-16 -translate-y-1/2 rounded-xl border border-orchid/50 bg-orchid/10 shadow-[0_0_40px_-10px_rgba(168,85,247,0.8)]" />
            <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 items-center justify-between px-4">
              <span className="text-orchid">▸</span>
              <span className="text-orchid">◂</span>
            </div>

            <div className="roulette-mask relative mx-auto h-48 w-full max-w-xs overflow-hidden">
              <motion.div style={{ y }} className="flex flex-col items-center will-change-transform">
                {looped.map((n, i) => (
                  <div
                    key={`${n}-${i}`}
                    className="flex h-16 w-full items-center justify-center font-display text-4xl font-extrabold text-white/90"
                    style={{ height: ITEM_H }}
                  >
                    {n}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          <button
            type="button"
            onClick={spinRoulette}
            disabled={phase === 'spinning' || phase === 'loading'}
            className="btn-primary mt-4 w-full"
          >
            {phase === 'spinning' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Girando…
              </>
            ) : (
              <>
                <Dices className="h-4 w-4" />
                Girar roleta (1–9)
              </>
            )}
          </button>
        </div>

        <div className="mb-5">
          <label
            htmlFor="phrase"
            className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-lilac/55"
          >
            Sua frase
          </label>
          <textarea
            id="phrase"
            value={phrase}
            onChange={(e) => setPhrase(e.target.value)}
            rows={3}
            className="input-lab resize-y min-h-[96px]"
            placeholder="Digite a mensagem secreta…"
            disabled={phase === 'loading' || phase === 'spinning'}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="btn-primary flex-1"
            disabled={!phrase.trim() || phase === 'loading' || phase === 'spinning'}
            onClick={() => runProcess('encrypt')}
          >
            <Lock className="h-4 w-4" />
            Criptografar
          </button>
          <button
            type="button"
            className="btn-ghost flex-1"
            disabled={!phrase.trim() || phase === 'loading' || phase === 'spinning'}
            onClick={() => runProcess('decrypt')}
          >
            <LockOpen className="h-4 w-4" />
            Descriptografar
          </button>
        </div>
      </section>

      <section className="glass relative flex flex-col overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lilac/50">
              console do laboratório
            </p>
            <h2 className="font-display text-xl font-bold text-white">Saída</h2>
          </div>
          {phase === 'done' && (
            <button type="button" onClick={reset} className="btn-ghost !px-3 !py-2 text-xs">
              <RotateCcw className="h-3.5 w-3.5" />
              Limpar
            </button>
          )}
        </div>

        <div className="relative mb-4 flex-1 overflow-hidden rounded-2xl border border-lilac/10 bg-void/70 p-4 font-mono text-sm">
          <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-lilac/45">
            <span
              className={`h-2 w-2 rounded-full ${
                phase === 'loading' || phase === 'spinning'
                  ? 'bg-amber animate-pulse'
                  : phase === 'done'
                    ? 'bg-mint'
                    : 'bg-orchid/60'
              }`}
            />
            {statusLine}
          </div>

          <AnimatePresence mode="wait">
            {phase === 'loading' && (
              <motion.div
                key="load"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-3"
              >
                <div className="h-3 w-4/5 overflow-hidden rounded-full bg-grape/80">
                  <div className="h-full w-full shimmer rounded-full bg-orchid/40" />
                </div>
                <div className="h-3 w-3/5 overflow-hidden rounded-full bg-grape/80">
                  <div className="h-full w-full shimmer rounded-full bg-violet/40" />
                </div>
                <div className="mt-8 grid place-items-center py-8">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-orchid/30 blur-xl" />
                    <Loader2 className="relative h-12 w-12 animate-spin text-orchid" />
                  </div>
                  <p className="mt-4 text-center text-lilac/60">
                    Computador processando cifra…
                  </p>
                </div>
              </motion.div>
            )}

            {phase === 'done' && (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-lilac/45">
                  {mode === 'encrypt' ? 'ciphertext' : 'plaintext'} · k={k}
                </p>
                <p className="break-words text-lg leading-relaxed text-white sm:text-xl">
                  {result.split('').map((ch, i) => (
                    <motion.span
                      key={`${ch}-${i}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(i * 0.018, 0.6) }}
                      className={ch === ' ' ? 'inline-block w-2' : undefined}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </p>
              </motion.div>
            )}

            {(phase === 'idle' || phase === 'spinning') && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex h-full min-h-[200px] flex-col items-center justify-center text-center text-lilac/45"
              >
                <Sparkles className="mb-3 h-8 w-8 text-orchid/50" />
                <p>
                  Gire a roleta, escreva a frase e rode a cifra.
                  <br />O resultado aparece aqui, pronto pra copiar.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            className="btn-primary"
            disabled={!result}
            onClick={copyResult}
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copiar resultado
              </>
            )}
          </button>
          <div className="glass-soft flex items-center justify-center rounded-full px-4 py-3 font-mono text-xs text-lilac/70">
            A → {caesarEncrypt('A', k)} · z → {caesarEncrypt('z', k)}
          </div>
        </div>

        <p className="mt-4 font-mono text-[11px] leading-relaxed text-lilac/40">
          Fórmula: <span className="text-lilac/70">E(x) = (x + k) mod 26</span> ·{' '}
          <span className="text-lilac/70">D(x) = (x − k) mod 26</span>. Espaços e
          pontuação permanecem intactos.
        </p>
      </section>
    </div>
  )
}

function wait(ms: number) {
  const { promise, resolve } = Promise.withResolvers<void>()
  setTimeout(resolve, ms)
  return promise
}
