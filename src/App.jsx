import { Routes, Route, BrowserRouter } from "react-router-dom"
import Inicio from "./pages/inicio"
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App