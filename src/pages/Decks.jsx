import { useRef, useState } from 'react'
import { useDecks } from '../context/DeckContext'

export default function Decks() {
  const { decks, addDeck, updateDeck, deleteDeck, addCard, updateCard, deleteCard, importDeck } = useDecks()
  const [deckName, setDeckName] = useState('')
  const [deckDescription, setDeckDescription] = useState('')
  const [activeDeck, setActiveDeck] = useState(null)
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [tags, setTags] = useState('')
  const [editingCard, setEditingCard] = useState(null)
  const [editingDeck, setEditingDeck] = useState(null)
  const fileRef = useRef(null)

  function submitDeck(event) {
    event.preventDefault()
    if (!deckName.trim()) return
    if (editingDeck) updateDeck(editingDeck.id, deckName, deckDescription)
    else addDeck(deckName, deckDescription)
    setDeckName('')
    setDeckDescription('')
    setEditingDeck(null)
  }

  function openEditDeck(deck) {
    setEditingDeck(deck)
    setDeckName(deck.name)
    setDeckDescription(deck.description || '')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function submitCard(event) {
    event.preventDefault()
    if (!activeDeck || !front.trim() || !back.trim()) return
    if (editingCard) updateCard(activeDeck, editingCard.id, front, back, tags)
    else addCard(activeDeck, front, back, tags)
    setFront('')
    setBack('')
    setTags('')
    setEditingCard(null)
  }

  function editCard(card) {
    setEditingCard(card)
    setFront(card.front)
    setBack(card.back)
    setTags((card.tags || []).join(', '))
  }

  function exportDeck(deck) {
    const blob = new Blob([JSON.stringify(deck, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${deck.name.replace(/[^a-z0-9-_]/gi, '_')}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function handleImport(event) {
    const file = event.target.files?.[0]
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      importDeck(data)
      alert('Paquet importé avec succès.')
    } catch (error) {
      alert(error.message || 'Impossible de lire ce fichier JSON.')
    }
    event.target.value = ''
  }

  return (
    <div>
      <div className="page-heading">
        <div>
          <h1>Mes paquets</h1>
          <p>Crée et organise tes paquets de flashcards.</p>
        </div>
        <button className="button button-light" onClick={() => fileRef.current?.click()}>Importer JSON</button>
        <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={handleImport} />
      </div>

      <form className="form-panel" onSubmit={submitDeck}>
        <h2>{editingDeck ? 'Modifier le paquet' : 'Créer un paquet'}</h2>
        <div className="form-grid">
          <label>Nom du paquet
            <input value={deckName} onChange={e => setDeckName(e.target.value)} placeholder="Exemple : JavaScript" required />
          </label>
          <label>Description
            <input value={deckDescription} onChange={e => setDeckDescription(e.target.value)} placeholder="Description du cours" />
          </label>
        </div>
        <div className="actions">
          <button className="button" type="submit">{editingDeck ? 'Enregistrer' : 'Ajouter le paquet'}</button>
          {editingDeck && <button className="button button-light" type="button" onClick={() => { setEditingDeck(null); setDeckName(''); setDeckDescription('') }}>Annuler</button>}
        </div>
      </form>

      {activeDeck && (
        <form className="form-panel" onSubmit={submitCard}>
          <h2>{editingCard ? 'Modifier la carte' : 'Ajouter une carte'}</h2>
          <label>Question
            <textarea value={front} onChange={e => setFront(e.target.value)} placeholder="Écris la question..." required />
          </label>
          <label>Réponse
            <textarea value={back} onChange={e => setBack(e.target.value)} placeholder="Écris la réponse..." required />
          </label>
          <label>Tags (séparés par des virgules)
            <input value={tags} onChange={e => setTags(e.target.value)} placeholder="React, JavaScript" />
          </label>
          <div className="actions">
            <button className="button" type="submit">{editingCard ? 'Enregistrer la carte' : 'Ajouter la carte'}</button>
            <button className="button button-light" type="button" onClick={() => { setActiveDeck(null); setEditingCard(null); setFront(''); setBack(''); setTags('') }}>Fermer</button>
            {editingCard && <button className="button button-light" type="button" onClick={() => { setEditingCard(null); setFront(''); setBack(''); setTags('') }}>Annuler modification</button>}
          </div>
        </form>
      )}

      <div className="deck-list">
        {decks.length === 0 ? (
          <div className="empty-state">Aucun paquet pour le moment. Crée ton premier paquet ci-dessus.</div>
        ) : decks.map(deck => (
          <section className="deck-card" key={deck.id}>
            <div className="deck-header">
              <div>
                <h2>{deck.name}</h2>
                <p>{deck.description || 'Aucune description'} · {deck.cards.length} carte(s)</p>
              </div>
              <div className="actions">
                <button className="small-button" onClick={() => { setActiveDeck(deck.id); setEditingCard(null); setFront(''); setBack(''); setTags('') }}>Ajouter une carte</button>
                <button className="small-button" onClick={() => openEditDeck(deck)}>Modifier</button>
                <button className="small-button" onClick={() => exportDeck(deck)}>Exporter</button>
                <button className="small-button danger" onClick={() => { if (confirm(`Supprimer le paquet "${deck.name}" ?`)) { deleteDeck(deck.id); if (activeDeck === deck.id) setActiveDeck(null) } }}>Supprimer</button>
              </div>
            </div>
            {deck.cards.length > 0 && (
              <div className="card-list">
                {deck.cards.map(card => (
                  <div className="flashcard-row" key={card.id}>
                    <div>
                      <strong>{card.front}</strong>
                      <p>{card.back}</p>
                      {(card.tags || []).length > 0 && <div className="tags">{card.tags.map(tag => <span key={tag}>{tag}</span>)}</div>}
                    </div>
                    <div className="actions">
                      <button className="small-button" onClick={() => { setActiveDeck(deck.id); editCard(card); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>Modifier</button>
                      <button className="small-button danger" onClick={() => { if (confirm('Supprimer cette carte ?')) deleteCard(deck.id, card.id) }}>Supprimer</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  )
}
