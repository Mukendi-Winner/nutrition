import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import nutritionAssistant from './data.js'
import Chat from './pages/Chat.jsx'
import Home from './pages/Home.jsx'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home assistant={nutritionAssistant} />} />
      <Route path="/chat" element={<Chat assistant={nutritionAssistant} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
