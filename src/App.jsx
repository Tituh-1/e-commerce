
import { Routes, Route, BrowserRouter } from "react-router-dom"
import Inicio from "./pages/inicio"
import Admin from "./pages/admin"
import ProdutoDetalhe from "./pages/ProdutoDetalhe"
import './App.css'

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Inicio />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/produto/:id" element={<ProdutoDetalhe />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
