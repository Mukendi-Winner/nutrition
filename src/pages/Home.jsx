import AppBrand from '../components/AppBrand.jsx'
import UniversityAssistant from '../components/UniversityAssistant.jsx'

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

            <div className="hero-chips" aria-label="Points forts">
              {assistant.highlights.map((item) => (
                <span key={item} className="hero-chip">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-side">
            <UniversityAssistant assistant={assistant} />

            <div className="hero-note">
              <p className="hero-note__label">Ce que tu peux demander</p>
              <ul className="question-list">
                {assistant.quickQuestions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
            </div>
          </div>
        </header>

        <section className="insight-grid" aria-label="Repères nutritionnels">
          <article className="insight-panel insight-panel--accent">
            <p className="section-kicker">Ce que lassistant explique</p>
            <h2>Des reponses naturelles, mais toujours basees sur le contexte</h2>
            <div className="theme-list">
              {assistant.themes.map((theme) => (
                <span key={theme} className="theme-pill">
                  {theme}
                </span>
              ))}
            </div>
          </article>

          <article className="insight-panel">
            <p className="section-kicker">Pourquoi varier les repas</p>
            <h2>Lequilibre compte plus que lorigine du plat</h2>
            <p>
              Un repas traditionnel bien compose peut etre aussi nutritif, voire plus, quun
              repas base uniquement sur des aliments simples et repetitifs.
            </p>
            <p>
              Varier les feuilles vertes, les legumes, les fruits et les sources de proteines
              aide a couvrir plus de nutriments au fil des repas.
            </p>
          </article>
        </section>

        <section className="myth-grid" aria-label="Mythes et erreurs frequentes">
          {assistant.myths.map((item) => (
            <article key={item.title} className="info-card">
              <p className="section-kicker">Mythe ou idee utile</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}

          <article className="info-card info-card--wide">
            <p className="section-kicker">Erreurs frequentes</p>
            <h3>Les reflexes a corriger en priorite</h3>
            <ul className="mistake-list">
              {assistant.commonMistakes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </section>
      </div>
    </main>
  )
}

export default Home
