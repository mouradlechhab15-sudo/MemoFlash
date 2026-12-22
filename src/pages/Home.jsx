import { Link } from 'react-router-dom'
import { useDecks, getToday } from '../context/DeckContext'
import StatCard from '../components/StatCard'

function getAllCards(decks) {
  return decks.flatMap(deck => deck.cards.map(card => ({ ...card, deckName: deck.name })))
}

function getStreak(cards) {
  const dates = new Set(cards.flatMap(card => (card.reviewHistory || []).map(review => review.date)))
  const date = new Date()
  let key = getToday()
  if (!dates.has(key)) {
    date.setDate(date.getDate() - 1)
    key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }
  let streak = 0
  while (dates.has(key)) {
    streak += 1
    date.setDate(date.getDate() - 1)
    key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }
  return streak
}

export default function Home() {
  const { decks } = useDecks()
  const cards = getAllCards(decks)
  const dueCards = cards.filter(card => !card.dueDate || card.dueDate <= getToday()).length
  const history = cards.flatMap(card => card.reviewHistory || [])
  const success = history.length
    ? Math.round(history.filter(item => item.quality >= 3).length / history.length * 100)
    : 0
  const streak = getStreak(cards)

  return (
    <div>
      <section className="welcome">
        <h1>Bienvenue sur MemoFlash</h1>
        <p>Organise tes cours et révise avec des flashcards.</p>
        <div className="actions">
          <Link className="button" to="/decks">Créer un paquet</Link>
          <Link className="button button-light" to="/review">Commencer la révision</Link>
        </div>
      </section>

      <div className="section-title">
        <h2>Ma progression</h2>
        <Link to="/statistics">Voir les statistiques</Link>
      </div>

      <div className="stats-grid">
        <StatCard label="Mes paquets" value={decks.length} detail="Paquets créés" />
        <StatCard label="Total des cartes" value={cards.length} detail="Cartes enregistrées" />
        <StatCard label="À réviser aujourd'hui" value={dueCards} detail="Cartes à revoir" />
        <StatCard label="Taux de réussite" value={`${success}%`} detail={`${streak} jour(s) de série`} />
      </div>

      <section className="simple-panel">
        <h2>Commencer à apprendre</h2>
        <p>Crée ton premier paquet, ajoute des questions et commence ta révision.</p>
        <Link className="text-link" to="/decks">Gérer mes paquets </Link>
      </section>
    </div>
  )
}
