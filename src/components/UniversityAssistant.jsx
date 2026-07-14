import { useRef, useState } from 'react'
import { startNutritionAssistant } from '../services/universityGuide.js'

function UniversityAssistant({ assistant }) {
  const [guideStatus, setGuideStatus] = useState('idle')
  const guideSessionRef = useRef(null)

  const handleGuideClick = async () => {
    if (guideStatus === 'connecting') {
      return
    }

    if (guideSessionRef.current) {
      guideSessionRef.current.stop()
      guideSessionRef.current = null
      setGuideStatus('idle')
      return
    }

    setGuideStatus('connecting')

    guideSessionRef.current = await startNutritionAssistant(assistant, {
      onStatus: setGuideStatus,
      onLog: (message, detail) => console.log(`[Nova Nutri] ${message}`, detail || ''),
      onClose: () => {
        guideSessionRef.current = null
      },
    })
  }

  const guideLabel = {
    idle: "parler a l'assistant",
    connecting: 'connexion en cours...',
    listening: 'arreter la discussion',
    answering: 'il cherche la bonne reponse...',
    speaking: 'il repond...',
    error: 'reessayer',
  }[guideStatus]

  return (
    <section className="assistant-panel" aria-label="Assistant nutritionnel">
      <div className="assistant-heading">
        <span className="assistant-mark" aria-hidden="true">
          N
        </span>
        <div>
          <p>Assistant nutritionnel</p>
          <h2>{assistant.nom}</h2>
        </div>
      </div>

      <p className="assistant-copy">
        Lance une conversation vocale naturelle. L'assistant utilise le contexte nutritionnel
        fourni pour repondre de facon claire et humaine.
      </p>

      <button
        className={`guide-button guide-button--${guideStatus}`}
        type="button"
        onClick={handleGuideClick}
        disabled={guideStatus === 'connecting'}
      >
        <span className="guide-status-dot" aria-hidden="true"></span>
        <span>{guideLabel}</span>
      </button>
    </section>
  )
}

export default UniversityAssistant
