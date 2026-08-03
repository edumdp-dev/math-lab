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
    <div className="lab-bg min-h-dvh">
      <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 py-5 sm:px-6 sm:py-8">
        {showBack && onHome ? (
          <div className="mb-5">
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
