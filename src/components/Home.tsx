import { motion } from 'framer-motion'
import { IconLock, IconMusic } from './icons'

export type ExperimentId = 'caesar' | 'spotify'

interface HomeProps {
  onSelect: (id: ExperimentId) => void
}

const experiments = [
  {
    id: 'caesar' as const,
    title: 'Cifra de César',
    desc: 'Roleta de deslocamento e criptografia instantânea.',
    Icon: IconLock,
  },
  {
    id: 'spotify' as const,
    title: 'Recomendação de Algoritmo',
    desc: 'Responda poucas perguntas e receba a faixa ideal.',
    Icon: IconMusic,
  },
]

export function Home({ onSelect }: HomeProps) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-8 py-6 sm:py-10">
      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center text-[1.85rem] font-semibold tracking-tight text-ink sm:text-4xl"
      >
        Seja bem vindo ao nosso
        <span className="mt-1 block text-violet">laboratório de testes!!</span>
      </motion.h1>

      <p className="mx-auto max-w-md text-center text-sm text-muted sm:text-base">
        Escolha um experimento
      </p>

      <div className="mx-auto grid w-full max-w-3xl gap-4 sm:grid-cols-2">
        {experiments.map((exp, i) => {
          const Icon = exp.Icon
          return (
            <motion.button
              key={exp.id}
              type="button"
              onClick={() => onSelect(exp.id)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i }}
              whileTap={{ scale: 0.985 }}
              className="card group cursor-pointer p-5 text-left transition hover:border-violet/40 hover:shadow-[0_16px_40px_-28px_rgba(124,58,237,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet/40 sm:p-6"
            >
              <span className="icon-badge mb-4 transition group-hover:bg-violet group-hover:text-white">
                <Icon size={22} />
              </span>
              <h2 className="text-lg font-semibold text-ink sm:text-xl">{exp.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{exp.desc}</p>
              <span className="mt-5 inline-flex text-sm font-semibold text-violet">Abrir →</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
