import { Routes, Route, BrowserRouter } from "react-router-dom"
import Inicio from "./pages/inicio"
import './App.css'
import Cadastro from './pages/Cadastro';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/Cadastro" element={<Cadastro />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App