import { useState } from 'react'
import { LabShell } from './components/LabShell'
import { Home, type ExperimentId } from './components/Home'
import { CaesarExperiment } from './components/CaesarExperiment'
import { SpotifyExperiment } from './components/SpotifyExperiment'

export default function App() {
  const [view, setView] = useState<ExperimentId | 'home'>('home')

  return (
    <LabShell showBack={view !== 'home'} onHome={() => setView('home')}>
      {view === 'home' && <Home onSelect={setView} />}
      {view === 'caesar' && <CaesarExperiment />}
      {view === 'spotify' && <SpotifyExperiment />}
    </LabShell>
  )
}
