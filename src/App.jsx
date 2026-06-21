import { useState } from 'react'
import { useProgress } from './hooks/useProgress.js'
import Home from './components/Home.jsx'
import Learn from './components/Learn.jsx'
import Practice from './components/Practice.jsx'

// Routeur minimal par état (pas de dépendance de routing).
export default function App() {
  const progress = useProgress()
  // view = { screen: 'home' | 'learn' | 'practice', notionId, mix }
  const [view, setView] = useState({ screen: 'home' })

  const goHome = () => setView({ screen: 'home' })
  const goLearn = (notionId) => setView({ screen: 'learn', notionId })
  const goPractice = (notionId) => setView({ screen: 'practice', notionId, mix: false })
  const goMix = () => setView({ screen: 'practice', mix: true })

  return (
    <main className="min-h-full">
      {view.screen === 'home' && (
        <Home progress={progress} onLearn={goLearn} onPractice={goPractice} onMix={goMix} />
      )}

      {view.screen === 'learn' && (
        <Learn notionId={view.notionId} onPractice={goPractice} onHome={goHome} />
      )}

      {view.screen === 'practice' && (
        <Practice
          key={`${view.notionId || 'mix'}-${view.mix}`}
          notionId={view.notionId}
          mix={view.mix}
          progress={progress}
          onHome={goHome}
        />
      )}
    </main>
  )
}
