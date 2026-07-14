import { useState } from 'react'
import { askNutritionAssistant, formatNutritionAnswer } from '../services/universityGuide.js'

function TextQuestionDock({ assistant }) {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(
    "Pose ta question en texte ici. L'assistant te repondra avec une synthese claire du contexte nutritionnel.",
  )
  const [status, setStatus] = useState('idle')

  const statusLabel = {
    idle: 'Question texte',
    loading: 'Recherche en cours...',
    success: 'Reponse du modele',
    error: 'Impossible de repondre',
  }[status]

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedQuestion = question.trim()

    if (!trimmedQuestion || status === 'loading') {
      return
    }

    setStatus('loading')
    setAnswer('Recherche en cours dans le contexte nutritionnel...')

    try {
      const payload = await askNutritionAssistant(assistant, trimmedQuestion)
      const formattedAnswer = formatNutritionAnswer(payload.text || '')

      setAnswer(formattedAnswer || "Aucune reponse exploitable n'a ete renvoyee par le modele.")
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setAnswer(error instanceof Error ? error.message : 'La requete texte a echoue.')
    }
  }

  return (
    <section className="nutrition-dock" aria-label="Assistant nutritionnel en texte">
      <div className="nutrition-dock__shell">
        <div className="nutrition-dock__response" aria-live="polite">
          <p className="nutrition-dock__status">{statusLabel}</p>
          <p className={`nutrition-dock__answer nutrition-dock__answer--${status}`}>
            {answer}
          </p>
        </div>

        <form className="nutrition-dock__form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="nutrition-question">
            Pose ta question nutritionnelle
          </label>
          <textarea
            id="nutrition-question"
            className="nutrition-dock__input"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ecris ta question ici, par exemple: Comment composer un repas equilibre ?"
            rows={2}
          />
          <button className="nutrition-dock__button" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Analyse...' : 'Envoyer'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default TextQuestionDock
