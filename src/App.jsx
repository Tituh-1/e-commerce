import { Routes, Route, BrowserRouter } from "react-router-dom"
import Inicio from "./pages/inicio"
import './App.css'
import Cadastro from './pages/Cadastro'
import Login from './pages/login'
import { AuthProvider } from "./context/compartilhar";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/Cadastro" element={<Cadastro />} />
        <Route path="/Login" element={<Login />} />
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  )
}

export default App