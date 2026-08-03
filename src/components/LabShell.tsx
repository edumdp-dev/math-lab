import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { FlaskConical, ArrowLeft } from 'lucide-react'

interface LabShellProps {
  children: ReactNode
  onHome?: () => void
  showBack?: boolean
  eyebrow?: string
}

export function LabShell({ children, onHome, showBack, eyebrow }: LabShellProps) {
  return (
    <div className="lab-bg relative min-h-dvh overflow-hidden">
      <div className="lab-grid pointer-events-none absolute inset-0" />

      {/* floating orbs */}
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-violet/30 blur-3xl float-y" />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-80 w-80 rounded-full bg-glow/20 blur-3xl float-y"
        style={{ animationDelay: '1.2s' }}
      />

      <div className="relative z-10 mx-auto flex min-h-dvh max-w-6xl flex-col px-4 pb-10 pt-5 sm:px-6 lg:px-8">
        <header className="mb-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onHome}
            className="group flex items-center gap-3 text-left"
          >
            <span className="relative grid h-11 w-11 place-items-center rounded-2xl border border-lilac/20 bg-grape/60 shadow-[0_0_30px_-8px_rgba(168,85,247,0.8)]">
              <FlaskConical className="h-5 w-5 text-orchid" />
              <span className="pulse-ring absolute inset-0 rounded-2xl border border-orchid/40" />
            </span>
            <span>
              <span className="block font-display text-sm font-bold tracking-wide text-white">
                Math Lab
              </span>
              <span className="block font-mono text-[11px] uppercase tracking-[0.22em] text-lilac/60">
                {eyebrow ?? 'laboratório de testes'}
              </span>
            </span>
          </button>

          {showBack && onHome && (
            <button type="button" onClick={onHome} className="btn-ghost text-sm">
              <ArrowLeft className="h-4 w-4" />
              Voltar ao menu
            </button>
          )}
        </header>

        <motion.main
          key={eyebrow}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-1 flex-col"
        >
          {children}
        </motion.main>

        <footer className="mt-10 flex items-center justify-between border-t border-lilac/10 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-lilac/40">
          <span>protocolo roxo · v1.0</span>
          <span>cifra · recomendação</span>
        </footer>
      </div>
    </div>
  )
}
