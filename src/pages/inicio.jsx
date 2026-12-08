import ThemeButton from "../components/theme-button"
import '../App.css'
import NavigateButton from "../components/navigateButton"
import SearchBar from "../components/barraPesquisa"
import FilterBar from "../components/botãoFiltro"
import { useState } from "react"
import { Link } from 'react-router-dom';
import { useAuth } from "../context/compartilhar";

export default function Inicio() {
  const [dark, setDark] = useState(false);
  const tema = dark ? 'temaClaro' : 'temaEscuro';
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Todos');
  const { cliente, logout } = useAuth();

  return (
    <section id={tema}>
      <ThemeButton dark={dark} onToggle={() => setDark(!dark)} />
        <h1>LOJA DE BEBIDAS EBAAA UHUUL!</h1>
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
        <SearchBar search={search} setSearch={setSearch} />
        <FilterBar filter={filter} setFilter={setFilter} />
        <NavigateButton />
    </section>

   

  )
}