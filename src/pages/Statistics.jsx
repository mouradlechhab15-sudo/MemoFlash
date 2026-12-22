import { Link } from 'react-router-dom'
import { useDecks, getToday } from '../context/DeckContext'
import StatCard from '../components/StatCard'

function getStreak(cards) {
  const dates = new Set(cards.flatMap(card => (card.reviewHistory || []).map(item => item.date)))
  const date = new Date()
  let key = getToday()
  if (!dates.has(key)) {
    date.setDate(date.getDate() - 1)
    key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }
  let count = 0
  while (dates.has(key)) {
    count += 1
    date.setDate(date.getDate() - 1)
    key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }
  return count
}

export default function Statistics() {
  const { decks } = useDecks()
  const cards = decks.flatMap(deck => deck.cards)
  const history = cards.flatMap(card => card.reviewHistory || [])
  const due = cards.filter(card => !card.dueDate || card.dueDate <= getToday()).length
  const success = history.length ? Math.round(history.filter(item => item.quality >= 3).length / history.length * 100) : 0
  const difficult = history.filter(item => item.rating === 'Difficile').length
  const medium = history.filter(item => item.rating === 'Moyen').length
  const easy = history.filter(item => item.rating === 'Facile').length

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Statistiques</h1>
          <p>Consulte les résultats de tes révisions.</p>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard label="Nombre de paquets" value={decks.length} />
        <StatCard label="Nombre de cartes" value={cards.length} />
        <StatCard label="Révisions effectuées" value={history.length} />
        <StatCard label="Taux de réussite" value={`${success}%`} />
      </div>

      <section className="form-panel">
        <h2>Résumé de mes révisions</h2>
        <p>Cartes à réviser aujourd'hui : <strong>{due}</strong></p>
        <p>Série actuelle : <strong>{getStreak(cards)} jour(s)</strong></p>
        <div className="rating-stats">
          <p><span className=""></span> Difficile : {difficult}</p>
          <p><span className=""></span> Moyen : {medium}</p>
          <p><span className=""></span> Facile : {easy}</p>
        </div>
      </section>
      <Link className="text-link" to="/decks">Gérer mes paquets</Link>
    </div>
  )
}
