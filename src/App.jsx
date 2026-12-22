import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Decks from './pages/Decks'
import Review from './pages/Review'
import Statistics from './pages/Statistics'

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" className="logo">MemoFlash</NavLink>
          <nav>
            <NavLink to="/" end>Accueil</NavLink>
            <NavLink to="/decks">Mes paquets</NavLink>
            <NavLink to="/review">Révision</NavLink>
            <NavLink to="/statistics">Statistiques</NavLink>
          </nav>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/decks" element={<Decks />} />
          <Route path="/review" element={<Review />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <footer className="footer">MemoFlash — Application de révision avec des flashcards.</footer>
    </div>
  )
}
