import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LabShell } from './components/LabShell'
import { Home, type ExperimentId } from './components/Home'
import { CaesarExperiment } from './components/CaesarExperiment'
import { SpotifyExperiment } from './components/SpotifyExperiment'

export default function App() {
  const [view, setView] = useState<ExperimentId | 'home'>('home')

  const eyebrow =
    view === 'caesar'
      ? 'cifra de césar'
      : view === 'spotify'
        ? 'recomendação spotify'
        : 'laboratório de testes'

  return (
    <LabShell
      showBack={view !== 'home'}
      onHome={() => setView('home')}
      eyebrow={eyebrow}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="flex flex-1 flex-col"
        >
          {view === 'home' && <Home onSelect={setView} />}
          {view === 'caesar' && <CaesarExperiment />}
          {view === 'spotify' && <SpotifyExperiment />}
        </motion.div>
      </AnimatePresence>
    </LabShell>
  )
}
