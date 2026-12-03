import { Routes, Route, BrowserRouter } from "react-router-dom"
import Inicio from "./pages/inicio"
import CadastroProduto from "./pages/cadProdTemp"
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/cad" element={<CadastroProduto />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App