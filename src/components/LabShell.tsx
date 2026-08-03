import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { IconArrowLeft } from './icons'

interface LabShellProps {
  children: ReactNode
  onHome?: () => void
  showBack?: boolean
}

export function LabShell({ children, onHome, showBack }: LabShellProps) {
  return (
    <div className="lab-bg relative min-h-dvh">
      <div className="lab-grid-lines pointer-events-none absolute inset-0" />
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="floaty absolute -left-16 top-28 h-64 w-64 rounded-full bg-violet/10 blur-3xl" />
        <div
          className="floaty absolute -right-20 bottom-12 h-72 w-72 rounded-full bg-orchid/10 blur-3xl"
          style={{ animationDelay: '1.4s' }}
        />
      </div>

      <div className="relative mx-auto flex min-h-dvh w-full max-w-7xl flex-col px-4 py-5 sm:px-6 sm:py-8 lg:px-10">
        {showBack && onHome ? (
          <div className="mb-6">
            <button type="button" onClick={onHome} className="btn-ghost !px-3 !py-2 text-sm">
              <IconArrowLeft size={16} />
              Voltar
            </button>
          </div>
        ) : null}

        <motion.main
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
          className="flex flex-1 flex-col"
        >
          {children}
        </motion.main>
      </div>
    </div>
  )
}
