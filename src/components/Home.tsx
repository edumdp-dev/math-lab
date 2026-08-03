import { motion } from 'framer-motion'
import { IconChevron, IconLock, IconMusic } from './icons'

export type ExperimentId = 'caesar' | 'spotify'

interface HomeProps {
  onSelect: (id: ExperimentId) => void
}

const experiments = [
  {
    id: 'caesar' as const,
    title: 'Cifra de César',
    desc: 'Gire a roleta, escreva uma frase e veja a cifra nascer com animação.',
    meta: 'Criptografia',
    Icon: IconLock,
  },
  {
    id: 'spotify' as const,
    title: 'Recomendação de Algoritmo',
    desc: 'Responda o questionário e ouça na hora a faixa ranqueada pro seu gosto.',
    meta: 'Spotify',
    Icon: IconMusic,
  },
]

export function Home({ onSelect }: HomeProps) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-8 py-2 lg:gap-12">
      <div className="mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 font-mono text-[11px] uppercase tracking-[0.24em] text-violet"
        >
          escolha um experimento
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05, duration: 0.45 }}
          className="font-serif text-[2.6rem] leading-[1.02] text-ink sm:text-5xl md:text-6xl lg:text-[4.4rem]"
        >
          Seja bem vindo ao nosso
          <span className="relative mt-2 inline-block bg-gradient-to-r from-violet via-orchid to-violet-deep bg-clip-text italic text-transparent">
            laboratório de testes!!
            <svg
              viewBox="0 0 320 12"
              className="absolute -bottom-1 left-0 w-full text-violet/50"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M4 9C60 4 120 3 160 6s100 3 156-3"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </motion.h1>
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-5 md:grid-cols-2 lg:gap-8">
        {experiments.map((exp, i) => {
          const Icon = exp.Icon
          return (
            <motion.button
              key={exp.id}
              type="button"
              onClick={() => onSelect(exp.id)}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.08, duration: 0.4 }}
              whileHover={{ y: -6 }}
              whileTap={{ scale: 0.985 }}
              className="card card-interactive group relative min-h-[13rem] cursor-pointer overflow-hidden p-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-violet/40 sm:p-8"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-violet/10 blur-2xl transition duration-300 group-hover:bg-violet/25" />
              <div className="pointer-events-none absolute bottom-4 right-5 font-serif text-[6.5rem] italic leading-none text-violet/[0.07] transition group-hover:text-violet/[0.14]">
                {i + 1}
              </div>

              <div className="relative flex items-start justify-between gap-4">
                <span className="icon-badge !h-14 !w-14">
                  <Icon size={26} />
                </span>
                <span className="rounded-full border border-line bg-paper px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  {exp.meta}
                </span>
              </div>

              <h2 className="relative mt-6 font-serif text-3xl text-ink sm:text-4xl">
                {exp.title}
              </h2>
              <p className="relative mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                {exp.desc}
              </p>

              <span className="relative mt-7 inline-flex items-center gap-1 text-sm font-semibold text-violet">
                Abrir experimento
                <IconChevron size={16} className="transition group-hover:translate-x-1" />
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
