import { createContext, useContext, useMemo } from 'react'
import useLocalStorage from '../hooks/useLocalStorage'

const DeckContext = createContext(null)

export function getToday() {
  const date = new Date()
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function makeId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function DeckProvider({ children }) {
  const [decks, setDecks] = useLocalStorage('memoflash-decks', [])

  function addDeck(name, description) {
    const deck = { id: makeId(), name: name.trim(), description: description.trim(), cards: [], createdAt: getToday() }
    setDecks(current => [...current, deck])
    return deck.id
  }

  function updateDeck(deckId, name, description) {
    setDecks(current => current.map(deck =>
      deck.id === deckId ? { ...deck, name: name.trim(), description: description.trim() } : deck
    ))
  }

  function deleteDeck(deckId) {
    setDecks(current => current.filter(deck => deck.id !== deckId))
  }

  function addCard(deckId, front, back, tags) {
    const card = {
      id: makeId(),
      front: front.trim(),
      back: back.trim(),
      tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
      dueDate: getToday(),
      interval: 0,
      repetitions: 0,
      easeFactor: 2.5,
      reviewHistory: [],
    }
    setDecks(current => current.map(deck =>
      deck.id === deckId ? { ...deck, cards: [...deck.cards, card] } : deck
    ))
  }

  function updateCard(deckId, cardId, front, back, tags) {
    setDecks(current => current.map(deck => deck.id !== deckId ? deck : {
      ...deck,
      cards: deck.cards.map(card => card.id === cardId ? {
        ...card,
        front: front.trim(),
        back: back.trim(),
        tags: tags.split(',').map(tag => tag.trim()).filter(Boolean),
      } : card),
    }))
  }

  function deleteCard(deckId, cardId) {
    setDecks(current => current.map(deck => deck.id !== deckId ? deck : {
      ...deck,
      cards: deck.cards.filter(card => card.id !== cardId),
    }))
  }

  function rateCard(deckId, cardId, rating) {
    const quality = rating === 'Difficile' ? 2 : rating === 'Moyen' ? 3 : 5
    const today = getToday()
    setDecks(current => current.map(deck => deck.id !== deckId ? deck : {
      ...deck,
      cards: deck.cards.map(card => {
        if (card.id !== cardId) return card
        let repetitions = card.repetitions || 0
        let interval = card.interval || 0
        let easeFactor = card.easeFactor || 2.5

        if (quality < 3) {
          repetitions = 0
          interval = 1
        } else {
          repetitions += 1
          if (repetitions === 1) interval = 1
          else if (repetitions === 2) interval = 6
          else interval = Math.round(Math.max(1, interval) * easeFactor)
        }

        easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)))
        const due = new Date()
        due.setDate(due.getDate() + interval)
        const dueDate = `${due.getFullYear()}-${String(due.getMonth() + 1).padStart(2, '0')}-${String(due.getDate()).padStart(2, '0')}`

        return {
          ...card,
          repetitions,
          interval,
          easeFactor,
          dueDate,
          reviewHistory: [...(card.reviewHistory || []), { date: today, quality, rating }],
        }
      }),
    }))
  }

  function importDeck(data) {
    if (!data || typeof data.name !== 'string' || !Array.isArray(data.cards)) {
      throw new Error('Le fichier JSON ne contient pas un paquet valide.')
    }
    const deck = {
      id: makeId(),
      name: `${data.name} (importé)`,
      description: typeof data.description === 'string' ? data.description : '',
      createdAt: getToday(),
      cards: data.cards.map(card => ({
        id: makeId(),
        front: String(card.front || ''),
        back: String(card.back || ''),
        tags: Array.isArray(card.tags) ? card.tags : [],
        dueDate: card.dueDate || getToday(),
        interval: Number(card.interval || 0),
        repetitions: Number(card.repetitions || 0),
        easeFactor: Number(card.easeFactor || 2.5),
        reviewHistory: Array.isArray(card.reviewHistory) ? card.reviewHistory : [],
      })),
    }
    setDecks(current => [...current, deck])
  }

  const value = useMemo(() => ({
    decks, addDeck, updateDeck, deleteDeck, addCard, updateCard,
    deleteCard, rateCard, importDeck, setDecks,
  }), [decks])

  return <DeckContext.Provider value={value}>{children}</DeckContext.Provider>
}

export function useDecks() {
  const context = useContext(DeckContext)
  if (!context) throw new Error('useDecks doit être utilisé dans DeckProvider')
  return context
}
