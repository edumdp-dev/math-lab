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
const ITEM_H = 60

export function CaesarExperiment() {
  const [k, setK] = useState(3)
  const [plain, setPlain] = useState('Seja bem vindo ao laboratorio')
  const [cipher, setCipher] = useState('')
  const [phase, setPhase] = useState<Phase>('idle')
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt')
  const [status, setStatus] = useState('Pronto para cifrar')
  const [copied, setCopied] = useState<'plain' | 'cipher' | null>(null)
  const y = useMotionValue(-ITEM_H * (K_VALUES.length * 5 + 2) + ITEM_H)
  const spinLock = useRef(false)

  const looped = useMemo(() => {
    const copies: number[] = []
    for (let c = 0; c < 14; c++) copies.push(...K_VALUES)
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
    setStatus('Girando a roleta…')

    const targetK = 1 + Math.floor(Math.random() * 9)
    const landIndex = K_VALUES.length * 10 + K_VALUES.indexOf(targetK)
    await animate(y, -landIndex * ITEM_H + ITEM_H, {
      duration: 2.5,
      ease: [0.12, 0.8, 0.12, 1],
    })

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
    // Prefer cipher field; if empty, treat plain as ciphertext paste.
    const source = (cipher.trim() ? cipher : plain).trim()
    if (!source) return

    setMode('decrypt')
    setPhase('loading')
    setStatus('Revertendo deslocamento…')
    await wait(650)
    const out = caesarDecrypt(source, k)
    // Cipher box becomes the new readable text (what users expect to "see change")
    setCipher(out)
    setPlain(out)
    setStatus('Texto restaurado no campo cifrado')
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

  return (
    <div className="flex flex-1 flex-col gap-5 lg:gap-7">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet">
            experimento
          </p>
          <h1 className="mt-1 font-serif text-4xl text-ink sm:text-5xl">Cifra de César</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
            Cada letra anda <span className="font-mono text-violet">k</span> casas no alfabeto.
            Criptografe para gerar o cifrado; descriptografe para transformar o cifrado no texto
            novo.
          </p>
        </div>
        <button type="button" className="btn-ghost" onClick={reset} disabled={busy}>
          <IconReset size={16} />
          Limpar
        </button>
      </header>

      <div className="grid flex-1 gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="card flex flex-col p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-muted">Roleta de deslocamento</h2>
            <span className="rounded-full bg-soft px-3 py-1 font-mono text-xs font-semibold text-violet">
              k = {k}
            </span>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-line bg-paper">
            <div className="pointer-events-none absolute inset-x-4 top-1/2 z-10 h-14 -translate-y-1/2 rounded-xl border border-violet/35 bg-violet/5 shadow-[0_0_30px_-12px_rgba(124,58,237,0.8)]" />
            <div className="pointer-events-none absolute inset-x-0 top-1/2 z-20 flex -translate-y-1/2 justify-between px-4 text-violet">
              <span>▸</span>
              <span>◂</span>
            </div>
            <div className="roulette-mask relative mx-auto h-44 max-w-[14rem] overflow-hidden sm:h-52">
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

          <p className="mt-4 font-mono text-xs text-muted">
            A → {caesarEncrypt('A', k)} · z → {caesarEncrypt('z', k)} · E(x)=(x+k) mod 26
          </p>
        </section>

        <section className="card flex flex-col gap-5 p-5 sm:p-6">
          <div className="grid gap-4 lg:grid-cols-2">
            <Field
              id="plain"
              label="Texto original"
              value={plain}
              onChange={setPlain}
              disabled={busy}
              onCopy={() => copy('plain')}
              copied={copied === 'plain'}
              placeholder="Digite a frase…"
            />
            <Field
              id="cipher"
              label="Texto cifrado"
              value={cipher}
              onChange={setCipher}
              disabled={busy}
              onCopy={() => copy('cipher')}
              copied={copied === 'cipher'}
              placeholder="Resultado aparece aqui…"
              highlight={phase === 'done'}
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

          <AnimatePresence mode="wait">
            <motion.div
              key={status + phase}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-line bg-paper px-4 py-3 font-mono text-xs text-muted"
            >
              {status}
              {phase === 'loading' && (
                <span className="mt-2 block h-1 overflow-hidden rounded-full bg-line">
                  <span className="block h-full w-1/2 animate-pulse rounded-full bg-violet" />
                </span>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  disabled,
  onCopy,
  copied,
  placeholder,
  highlight,
}: {
  id: string
  label: string
  value: string
  onChange: (v: string) => void
  disabled?: boolean
  onCopy: () => void
  copied: boolean
  placeholder: string
  highlight?: boolean
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-muted">
          {label}
        </label>
        <button
          type="button"
          className="btn-ghost !px-2.5 !py-1.5 text-xs"
          onClick={onCopy}
          disabled={!value}
        >
          {copied ? <IconCheck size={14} /> : <IconCopy size={14} />}
          Copiar
        </button>
      </div>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={6}
        className={`input-lab min-h-[140px] resize-y ${
          highlight ? 'border-violet/50 shadow-[0_0_0_3px_rgba(124,58,237,0.12)]' : ''
        }`}
        placeholder={placeholder}
        disabled={disabled}
      />
    </div>
  )
}

function wait(ms: number) {
  const { promise, resolve } = Promise.withResolvers<void>()
  setTimeout(resolve, ms)
  return promise
}
