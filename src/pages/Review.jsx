import { useMemo, useReducer, useState } from 'react'
import { useDecks, getToday } from '../context/DeckContext'

const initialState = { index: 0, flipped: false, completed: 0 }

function sessionReducer(state, action) {
  switch (action.type) {
    case 'FLIP':
      return { ...state, flipped: !state.flipped }
    case 'NEXT':
      return { index: 0, flipped: false, completed: state.completed + 1 }
    case 'RESET':
      return initialState
    default:
      return state
  }
}

export default function Review() {
  const { decks, rateCard } = useDecks()
  const [state, dispatch] = useReducer(sessionReducer, initialState)
  const [selectedDeck, setSelectedDeck] = useState('all')

  const dueCards = useMemo(() => decks
    .filter(deck => selectedDeck === 'all' || deck.id === selectedDeck)
    .flatMap(deck => deck.cards
      .filter(card => !card.dueDate || card.dueDate <= getToday())
      .map(card => ({ ...card, deckId: deck.id, deckName: deck.name }))), [decks, selectedDeck])

  const card = dueCards[0]

  function rate(rating) {
    if (!card) return
    rateCard(card.deckId, card.id, rating)
    dispatch({ type: 'NEXT' })
  }

  function onKeyDown(event) {
    if (event.code === 'Space') {
      event.preventDefault()
      dispatch({ type: 'FLIP' })
    }
    if (state.flipped && event.key === '1') rate('Difficile')
    if (state.flipped && event.key === '2') rate('Moyen')
    if (state.flipped && event.key === '3') rate('Facile')
  }

  return (
    <div onKeyDown={onKeyDown} tabIndex="0" className="review-page">
      <div className="page-heading">
        <div>
          <h1>Révision</h1>
          <p>Révise les cartes qui sont prévues pour aujourd'hui.</p>
        </div>
        <select value={selectedDeck} onChange={e => { setSelectedDeck(e.target.value); dispatch({ type: 'RESET' }) }}>
          <option value="all">Tous les paquets</option>
          {decks.map(deck => <option value={deck.id} key={deck.id}>{deck.name}</option>)}
        </select>
      </div>

      {card ? (
        <div className="review-area">
          <p className="review-count">Carte à réviser · {dueCards.length} restante(s)</p>
          <div className={`study-card ${state.flipped ? 'flipped' : ''}`}>
            <span className="card-side">{state.flipped ? 'RÉPONSE' : 'QUESTION'}</span>
            <div className="study-card-content">{state.flipped ? card.back : card.front}</div>
            <p className="muted">{card.deckName}</p>
          </div>
          {!state.flipped ? (
            <button className="button" onClick={() => dispatch({ type: 'FLIP' })}>Afficher la réponse</button>
          ) : (
            <div className="rating-area">
              <p>Comment as-tu trouvé cette carte ?</p>
              <div className="actions">
                <button className="button rating-hard" onClick={() => rate('Difficile')}>Difficile (1)</button>
                <button className="button rating-medium" onClick={() => rate('Moyen')}>Moyen (2)</button>
                <button className="button rating-easy" onClick={() => rate('Facile')}>Facile (3)</button>
              </div>
            </div>
          )}
          <p className="keyboard-help">Astuce : Espace pour retourner la carte. Touches 1, 2 et 3 pour noter.</p>
        </div>
      ) : (
        <div className="empty-state review-empty">
          <h2>Bravo !</h2>
          <p>Tu n'as plus de cartes à réviser pour le moment.</p>
          <p>Ajoute des cartes ou reviens demain pour continuer.</p>
        </div>
      )}
    </div>
  )
}
