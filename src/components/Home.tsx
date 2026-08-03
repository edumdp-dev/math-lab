import { motion } from 'framer-motion'
import { KeyRound, Music2, Sparkles, ChevronRight } from 'lucide-react'

export type ExperimentId = 'caesar' | 'spotify'

interface HomeProps {
  onSelect: (id: ExperimentId) => void
}

const experiments = [
  {
    id: 'caesar' as const,
    num: '01',
    title: 'Cifra de César',
    tag: 'Criptografia clássica',
    desc: 'Gire a roleta do deslocamento k (1–9), digite uma frase e veja o laboratório criptografar — ou reverter — com animação de processamento.',
    icon: KeyRound,
    accent: 'from-violet to-orchid',
  },
  {
    id: 'spotify' as const,
    num: '02',
    title: 'Recomendação de Algoritmo',
    tag: 'Motor estilo Spotify',
    desc: 'Responda sobre gênero, horário, clima e energia. O algoritmo ranqueia faixas reais e devolve a trilha perfeita com capa e link oficial.',
    icon: Music2,
    accent: 'from-glow to-violet',
  },
]

export function Home({ onSelect }: HomeProps) {
  return (
    <div className="flex flex-1 flex-col justify-center gap-10 py-4">
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-orchid/30 bg-grape/50 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-lilac"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber" />
          sessão aberta
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.55 }}
          className="font-serif text-4xl leading-[1.05] text-white text-glow sm:text-5xl md:text-6xl"
        >
          Seja bem‑vindo ao nosso
          <span className="block bg-gradient-to-r from-lilac via-orchid to-glow bg-clip-text italic text-transparent">
            laboratório de testes!!
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.5 }}
          className="mx-auto mt-5 max-w-xl text-base text-lilac/75 sm:text-lg"
        >
          Escolha um experimento. Cada bancada mistura matemática aplicada,
          animações e assets reais — capas oficiais, links do Spotify e uma
          roleta de deslocamento digna de filme de hacker.
        </motion.p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {experiments.map((exp, i) => {
          const Icon = exp.icon
          return (
            <motion.button
              key={exp.id}
              type="button"
              onClick={() => onSelect(exp.id)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 + i * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.985 }}
              className="group glass relative overflow-hidden rounded-3xl p-6 text-left outline-none focus-visible:ring-2 focus-visible:ring-orchid/70"
            >
              <div
                className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${exp.accent} opacity-30 blur-2xl transition-opacity duration-300 group-hover:opacity-55`}
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-void/40">
                    <Icon className="h-5 w-5 text-orchid" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-lilac/50">
                      experimento {exp.num}
                    </p>
                    <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {exp.title}
                    </h2>
                  </div>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-full border border-lilac/20 bg-white/5 text-lilac transition group-hover:border-orchid/50 group-hover:bg-orchid/20 group-hover:text-white">
                  <ChevronRight className="h-4 w-4" />
                </span>
              </div>

              <p className="relative mt-3 inline-flex rounded-full border border-orchid/25 bg-orchid/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-orchid">
                {exp.tag}
              </p>

              <p className="relative mt-4 text-sm leading-relaxed text-lilac/70 sm:text-[15px]">
                {exp.desc}
              </p>

              <div className="relative mt-6 flex items-center gap-2 font-display text-sm font-bold text-white">
                Iniciar experimento
                <span className="h-px flex-1 bg-gradient-to-r from-orchid/50 to-transparent" />
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
