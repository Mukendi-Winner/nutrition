import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import AppBrand from '../components/AppBrand.jsx'
import { askNutritionAssistant, formatNutritionAnswer } from '../services/universityGuide.js'

function Chat({ assistant }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Salut. Pose ta question nutritionnelle, et je te reponds avec le contexte local en gardant un ton simple.",
    },
  ])
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState('')
  const endRef = useRef(null)
  const nextIdRef = useRef(1)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isSending])

  const appendMessage = (message) => {
    setMessages((current) => [...current, message])
  }

  const updateMessage = (id, patch) => {
    setMessages((current) => current.map((message) => (message.id === id ? { ...message, ...patch } : message)))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedQuestion = input.trim()

    if (!trimmedQuestion || isSending) {
      return
    }

    const userMessage = {
      id: `user-${nextIdRef.current++}`,
      role: 'user',
      content: trimmedQuestion,
    }
    const pendingAssistantId = `assistant-${nextIdRef.current++}`

    setError('')
    appendMessage(userMessage)
    appendMessage({
      id: pendingAssistantId,
      role: 'assistant',
      content: 'Analyse du contexte en cours...',
      pending: true,
    })
    setInput('')
    setIsSending(true)

    try {
      const payload = await askNutritionAssistant(assistant, trimmedQuestion)
      const formattedAnswer = formatNutritionAnswer(payload.text || '')

      updateMessage(pendingAssistantId, {
        content: formattedAnswer || "Aucune reponse exploitable n'a ete renvoyee par le modele.",
        pending: false,
      })
    } catch (submitError) {
      const message =
        submitError instanceof Error ? submitError.message : 'La requete texte a echoue.'

      updateMessage(pendingAssistantId, {
        content: message,
        pending: false,
        error: true,
      })
      setError(message)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <main className="nutrition-shell chat-page">
      <div className="chat-stage">
        <header className="chat-topbar">
          <AppBrand />
          <Link className="chat-back-link" to="/">
            Retour a l'accueil
          </Link>
        </header>

        <section className="chat-hero">
          <div>
            <p className="hero-eyebrow">{assistant.hero.eyebrow}</p>
            <h1>Chat nutritionnel</h1>
            <p className="hero-lead">
              Pose ta question librement, vois l'historique des echanges, et continue la
              conversation comme dans un vrai chat.
            </p>
          </div>
          <div className="chat-hero__badge">
            <span>RAG texte</span>
            <strong>Conversation continue</strong>
          </div>
        </section>

        <section className="chat-shell" aria-label="Conversation nutritionnelle">
          <div className="chat-messages" aria-live="polite" aria-relevant="additions text">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`chat-bubble chat-bubble--${message.role} ${
                  message.pending ? 'chat-bubble--pending' : ''
                } ${message.error ? 'chat-bubble--error' : ''}`}
              >
                <p className="chat-bubble__label">
                  {message.role === 'user' ? 'Vous' : assistant.nom}
                </p>
                <div className="chat-bubble__content">{message.content}</div>
              </article>
            ))}
            <div ref={endRef} />
          </div>

          <form className="chat-composer" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="chat-question">
              Pose ta question nutritionnelle
            </label>
            <textarea
              id="chat-question"
              className="chat-composer__input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ecris ton message ici..."
              rows={2}
            />
            <button className="chat-composer__button" type="submit" disabled={isSending}>
              {isSending ? 'Envoi...' : 'Envoyer'}
            </button>
          </form>

          {error ? <p className="chat-footer-error">{error}</p> : null}
        </section>
      </div>
    </main>
  )
}

export default Chat
