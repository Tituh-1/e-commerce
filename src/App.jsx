
import { Routes, Route, BrowserRouter } from "react-router-dom"
import Inicio from "./pages/inicio"
import Admin from "./pages/admin"
import ProdutoDetalhe from "./pages/ProdutoDetalhe"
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
          <Route path="/admin" element={<Admin />} />
          <Route path="/produto/:id" element={<ProdutoDetalhe />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )

}

export default App
