import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ValentinePage from './pages/Valentine'
import ValentineYesPage from './pages/ValentineYes'
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
        {/* Default Valentine page */}
        <Route path="/" element={<ValentinePage />} />

        {/* The "Yes" page */}
        <Route path="/yes" element={<ValentineYesPage />} />

        {/* Optional: catch-all redirect */}
        <Route path="*" element={<ValentinePage />} />
      </Routes>
    </Router>
  )
}

export default App
