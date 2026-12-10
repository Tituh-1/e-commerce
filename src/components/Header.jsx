import { Link } from "react-router-dom";
import { useAuth } from "../context/compartilhar";
export default function Header() {
    const { cliente, logout } = useAuth();

    return (
        <header className="header">
            <h1>Loja de Bebidas</h1>

            <nav>
                <Link to="/Carrinho">
                    <button>Carrinho</button>
                </Link>

            {cliente ? (
                <div>
                <p>Bem-vindo(a), {cliente.nome}!</p>
                <button onClick={logout}>Sair</button>
                </div>
            ) : (
                <div>
                <Link to="/Login">
                    <button>Login</button>
                </Link>
                </div>
            )}
                    
            </nav>
        </header>
    )
}
