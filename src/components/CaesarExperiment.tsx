import { AnimatePresence, motion, useMotionValue, animate } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import { caesarDecrypt, caesarEncrypt } from '../lib/caesar'
import {
  IconCheck,
  IconCopy,
  IconDice,
  IconLock,
  IconReset,
  IconSpinner,
  IconUnlock,
} from './icons'

type Phase = 'idle' | 'spinning' | 'loading' | 'done'

const K_VALUES = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const ITEM_H = 64
const VISIBLE = 3

export function CaesarExperiment() {
  const [k, setK] = useState(3)
  const [plain, setPlain] = useState('Seja bem vindo ao laboratorio')
  const [cipher, setCipher] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const [status, setStatus] = useState('Pronto para cifrar')
  const [copied, setCopied] = useState<'plain' | 'cipher' | null>(null)
  const y = useMotionValue(0)
  const spinLock = useRef(false)
  const settledIndex = useRef(0)

  const looped = useMemo(() => {
    const copies: number[] = []
    for (let c = 0; c < 16; c++) copies.push(...K_VALUES)
    return copies
  }, [])

  function yForIndex(index: number) {
    // Center the selected row in a 3-row viewport
    return -(index * ITEM_H) + ITEM_H * Math.floor(VISIBLE / 2)
  }

  useEffect(() => {
    if (phase === 'spinning') return
    const idx = K_VALUES.indexOf(k)
    // Park on a stable middle copy
    const park = K_VALUES.length * 6 + idx
    settledIndex.current = park
    y.set(yForIndex(park))
  }, [k, phase, y])

  async function spinRoulette() {
    if (spinLock.current) return
    spinLock.current = true
    setPhase('spinning')
    setStatus('Girando a roleta…')

    const targetK = 1 + Math.floor(Math.random() * 9)
    const idx = K_VALUES.indexOf(targetK)
    // Land several full revolutions ahead of current park
    const landIndex = settledIndex.current + K_VALUES.length * 4 + ((idx - (settledIndex.current % K_VALUES.length) + K_VALUES.length) % K_VALUES.length)
    const targetY = yForIndex(landIndex)

    await animate(y, targetY, {
      duration: 2.8,
      ease: [0.12, 0.75, 0.08, 1],
    })

    // Snap exactly (guards float error)
    y.set(targetY)
    settledIndex.current = landIndex
    setK(targetK)
    setStatus(`Deslocamento travado em k = ${targetK}`)
    setPhase('idle')
    spinLock.current = false
  }

  async function runEncrypt() {
    if (!plain.trim() || spinLock.current) return
    setMode('encrypt')
    setPhase('loading')
    setStatus('Aplicando deslocamento…')
    await wait(650)
    const out = caesarEncrypt(plain, k)
    setCipher(out)
    setStatus('Texto cifrado gerado')
    setPhase('done')
  }

  async function runDecrypt() {
    if (spinLock.current) return
    const source = (cipher.trim() ? cipher : plain).trim()
    if (!source) return

    setMode('decrypt')
    setPhase('loading')
    setStatus('Revertendo deslocamento…')
    await wait(650)
    const out = caesarDecrypt(source, k)
    setCipher(out)
    setPlain(out)
    setStatus('Texto restaurado')
    setPhase('done')
  }

  async function copy(which: 'plain' | 'cipher') {
    const value = which === 'plain' ? plain : cipher
    if (!value) return
    try {
      await navigator.clipboard.writeText(value)
      setCopied(which)
      setTimeout(() => setCopied(null), 1400)
    } catch {
      setStatus('Falha ao copiar')
    }
  }

  function reset() {
    setPlain('Seja bem vindo ao laboratorio')
    setCipher('')
    setPhase('idle')
    setStatus('Pronto para cifrar')
    setCopied(null)
  }

  const busy = phase === 'loading' || phase === 'spinning'
  const sample = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const mapped = caesarEncrypt(sample, k)

  return (
    <div className="flex flex-1 flex-col gap-5 lg:gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet">
            experimento · 01
          </p>
          <h1 className="mt-1 font-serif text-4xl text-ink sm:text-5xl">Cifra de César</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Cada letra anda <span className="font-mono text-violet">k</span> casas no alfabeto.
            Criptografe para gerar o cifrado; descriptografe para restaurar o texto.
          </p>
        </div>
        <button type="button" className="btn-ghost" onClick={reset} disabled={busy}>
          <IconReset size={16} />
          Limpar
        </button>
      </header>

      <div className="grid flex-1 gap-5 xl:grid-cols-12">
        {/* Roulette column */}
        <section className="card flex flex-col p-5 sm:p-6 xl:col-span-4">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-muted">Roleta de deslocamento</h2>
            <span className="rounded-full bg-soft px-3 py-1 font-mono text-xs font-semibold text-violet">
              k = {k}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-line bg-paper">
            <div
              className="pointer-events-none absolute inset-x-3 z-10 rounded-xl border border-violet/40 bg-violet/8 shadow-[0_0_30px_-12px_rgba(109,40,217,0.75)]"
              style={{
                top: ITEM_H,
                height: ITEM_H,
              }}
            />
            <div
              className="pointer-events-none absolute inset-x-0 z-20 flex items-center justify-between px-3 text-violet"
              style={{ top: ITEM_H, height: ITEM_H }}
            >
              <span>▸</span>
              <span>◂</span>
            </div>
            <div
              className="roulette-mask relative mx-auto w-full max-w-[14rem] overflow-hidden"
              style={{ height: ITEM_H * VISIBLE }}
            >
              <motion.div style={{ y }} className="flex flex-col items-center will-change-transform">
                {looped.map((n, i) => (
                  <div
                    key={`${n}-${i}`}
                    className="flex w-full items-center justify-center font-serif text-4xl text-ink sm:text-5xl"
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
            disabled={busy}
            className="btn-primary mt-5 w-full"
          >
            {phase === 'spinning' ? <IconSpinner size={16} /> : <IconDice size={16} />}
            Girar roleta (1–9)
          </button>

          {/* Beautiful formula card */}
          <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-soft via-surface to-surface p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              fórmula com k = {k}
            </p>
            <div className="mt-3 space-y-2 font-serif text-xl leading-snug text-ink sm:text-2xl">
              <p>
                <span className="text-violet">E</span>
                <sub className="font-mono text-sm text-muted">k</sub>
                <span className="mx-1 text-muted">(x)</span>
                <span className="text-muted">=</span>
                <span className="ml-1">(x + {k}) mod 26</span>
              </p>
              <p>
                <span className="text-violet">D</span>
                <sub className="font-mono text-sm text-muted">k</sub>
                <span className="mx-1 text-muted">(x)</span>
                <span className="text-muted">=</span>
                <span className="ml-1">(x − {k}) mod 26</span>
              </p>
            </div>
            <div className="mt-4 rounded-xl border border-line bg-paper p-3">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                alfabeto ao vivo
              </p>
              <div className="overflow-x-auto">
                <div className="flex min-w-max gap-1 font-mono text-[11px]">
                  {sample.split('').map((ch, i) => (
                    <div key={ch} className="flex w-5 flex-col items-center gap-1">
                      <span className="text-muted">{ch}</span>
                      <span className="text-violet">↓</span>
                      <span className="font-semibold text-ink">{mapped[i]}</span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-3 font-mono text-xs text-muted">
                A → <span className="font-semibold text-violet">{caesarEncrypt('A', k)}</span>
                {' · '}
                z → <span className="font-semibold text-violet">{caesarEncrypt('z', k)}</span>
              </p>
            </div>
          </div>
        </section>

        {/* Text column: plain + CTAs on top, cipher below */}
        <section className="card flex flex-col gap-5 p-5 sm:p-6 xl:col-span-8">
          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label htmlFor="plain" className="text-sm font-medium text-muted">
                Texto original
              </label>
              <button
                type="button"
                className="btn-ghost !px-2.5 !py-1.5 text-xs"
                onClick={() => copy('plain')}
                disabled={!plain}
              >
                {copied === 'plain' ? <IconCheck size={14} /> : <IconCopy size={14} />}
                Copiar
              </button>
            </div>
            <textarea
              id="plain"
              value={plain}
              onChange={(e) => setPlain(e.target.value)}
              rows={5}
              className="input-lab min-h-[140px] resize-y"
              placeholder="Digite a frase…"
              disabled={busy}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              className="btn-primary"
              disabled={!plain.trim() || busy}
              onClick={runEncrypt}
            >
              {phase === 'loading' && mode === 'encrypt' ? (
                <IconSpinner size={16} />
              ) : (
                <IconLock size={16} />
              )}
              Criptografar
            </button>
            <button
              type="button"
              className="btn-ghost"
              disabled={(!cipher.trim() && !plain.trim()) || busy}
              onClick={runDecrypt}
            >
              {phase === 'loading' && mode === 'decrypt' ? (
                <IconSpinner size={16} />
              ) : (
                <IconUnlock size={16} />
              )}
              Descriptografar
            </button>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <label htmlFor="cipher" className="text-sm font-medium text-muted">
                Texto cifrado
              </label>
              <button
                type="button"
                className="btn-ghost !px-2.5 !py-1.5 text-xs"
                onClick={() => copy('cipher')}
                disabled={!cipher}
              >
                {copied === 'cipher' ? <IconCheck size={14} /> : <IconCopy size={14} />}
                Copiar
              </button>
            </div>
            <textarea
              id="cipher"
              value={cipher}
              onChange={(e) => setCipher(e.target.value)}
              rows={6}
              className={`input-lab min-h-[160px] resize-y ${
                phase === 'done'
                  ? 'border-violet/50 shadow-[0_0_0_3px_rgba(109,40,217,0.12)]'
                  : ''
              }`}
              placeholder="Resultado aparece aqui…"
              disabled={busy}
            />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={status + phase}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-line bg-paper px-4 py-3 font-mono text-xs text-muted"
            >
              {status}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  )
}

function wait(ms: number) {
  const { promise, resolve } = Promise.withResolvers<void>()
  setTimeout(resolve, ms)
  return promise
}
