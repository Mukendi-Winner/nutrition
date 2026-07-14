import AppBrand from '../components/AppBrand.jsx'
import UniversityAssistant from '../components/UniversityAssistant.jsx'
import { Link } from 'react-router-dom'

function Home({ assistant }) {
  return (
    <main className="nutrition-shell home-page">
      <div className="home-stage">
        <header className="home-hero">
          <div className="hero-copy">
            <AppBrand />

            <p className="hero-eyebrow">{assistant.hero.eyebrow}</p>
            <h1>{assistant.hero.title}</h1>
            <p className="hero-lead">{assistant.hero.lead}</p>

            <p className="hero-note">
              Pose ta question naturellement, en texte ou a l'oral, et l'assistant te repond avec
              le contexte nutritionnel local.
            </p>

            <div className="hero-actions">
              <Link className="hero-cta" to="/chat">
                Ouvrir le chat
              </Link>
              <p className="hero-action-note">
                Tu peux ensuite voir tout l'historique de la conversation dans une vraie page.
              </p>
            </div>
          </div>

          <UniversityAssistant assistant={assistant} />
        </header>
      </div>
    </main>
  )
}

export default Home
