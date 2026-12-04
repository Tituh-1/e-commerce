import { Routes, Route, BrowserRouter } from "react-router-dom"
import Inicio from "./pages/inicio"
import './App.css'
import Cadastro from './pages/Cadastro'
import Login from './pages/login'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/Cadastro" element={<Cadastro />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App