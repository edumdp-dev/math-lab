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
const ITEM_H = 56

export function CaesarExperiment() {
  const [k, setK] = useState(3)
  const [plain, setPlain] = useState('Seja bem vindo ao laboratorio')
  const [cipher, setCipher] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const [status, setStatus] = useState('Pronto')
  const [copied, setCopied] = useState<'plain' | 'cipher' | null>(null)
  const y = useMotionValue(-ITEM_H * (K_VALUES.length * 5 + 2) + ITEM_H)
  const spinLock = useRef(false)

  const looped = useMemo(() => {
    const copies: number[] = []
    for (let c = 0; c < 12; c++) copies.push(...K_VALUES)
    return copies
  }, [])

  useEffect(() => {
    if (phase !== 'idle' && phase !== 'done') return
    const idx = K_VALUES.indexOf(k)
    const base = K_VALUES.length * 5 + idx
    y.set(-base * ITEM_H + ITEM_H)
  }, [k, phase, y])

  async function spinRoulette() {
    if (spinLock.current) return
    spinLock.current = true
    setPhase('spinning')
    setStatus('Girando…')

    const targetK = 1 + Math.floor(Math.random() * 9)
    const landIndex = K_VALUES.length * 9 + K_VALUES.indexOf(targetK)
    await animate(y, -landIndex * ITEM_H + ITEM_H, {
      duration: 2.4,
      ease: [0.12, 0.8, 0.12, 1],
    })

    setK(targetK)
    setStatus(`k = ${targetK}`)
    setPhase('idle')
    spinLock.current = false
  }

  async function runEncrypt() {
    if (!plain.trim() || spinLock.current) return
    setMode('encrypt')
    setPhase('loading')
    setStatus('Criptografando…')
    await wait(700)
    const out = caesarEncrypt(plain, k)
    setCipher(out)
    setStatus('Pronto')
    setPhase('done')
  }

  async function runDecrypt() {
    if (spinLock.current) return
    const source = cipher.trim() ? cipher : plain
    if (!source.trim()) return

    setMode('decrypt')
    setPhase('loading')
    setStatus('Descriptografando…')
    await wait(700)
    const out = caesarDecrypt(source, k)
    setPlain(out)
    // keep cipher as the source that was decrypted
    if (!cipher.trim()) setCipher(source)
    setStatus('Pronto')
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
    setStatus('Pronto')
    setCopied(null)
  }

  const busy = phase === 'loading' || phase === 'spinning'

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-4 sm:gap-5">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            Cifra de César
          </h1>
          <p className="mt-1 text-sm text-muted">
            Deslocamento <span className="font-mono text-violet">k</span> no alfabeto
          </p>
        </div>
        <button type="button" className="btn-ghost !px-3 !py-2" onClick={reset} disabled={busy}>
          <IconReset size={16} />
          Limpar
        </button>
      </header>

      <div className="grid flex-1 gap-4 lg:grid-cols-2">
        <section className="card p-4 sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-medium text-muted">Deslocamento</span>
            <span className="rounded-full bg-soft px-2.5 py-1 font-mono text-xs font-semibold text-violet">
              k = {k}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-line bg-paper">
            <div className="pointer-events-none absolute inset-x-3 top-1/2 z-10 h-14 -translate-y-1/2 rounded-xl border border-violet/40 bg-violet/5" />
            <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 justify-between px-3 text-violet">
              <span>▸</span>
              <span>◂</span>
            </div>
            <div className="roulette-mask relative mx-auto h-40 max-w-[12rem] overflow-hidden">
              <motion.div style={{ y }} className="flex flex-col items-center will-change-transform">
                {looped.map((n, i) => (
                  <div
                    key={`${n}-${i}`}
                    className="flex w-full items-center justify-center text-3xl font-bold text-ink"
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
            className="btn-primary mt-4 w-full"
          >
            {phase === 'spinning' ? <IconSpinner size={16} /> : <IconDice size={16} />}
            Girar roleta
          </button>
        </section>

        <section className="card flex flex-col gap-4 p-4 sm:p-5">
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
              rows={3}
              className="input-lab min-h-[88px] resize-y"
              placeholder="Digite a frase…"
              disabled={busy}
            />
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
              rows={3}
              className="input-lab min-h-[88px] resize-y"
              placeholder="Resultado da cifra aparece aqui…"
              disabled={busy}
            />
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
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

          <AnimatePresence mode="wait">
            <motion.p
              key={status}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-mono text-xs text-muted"
            >
              {status}
              {phase === 'done' ? ` · A→${caesarEncrypt('A', k)}` : ''}
            </motion.p>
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
