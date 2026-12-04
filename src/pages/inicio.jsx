import ThemeButton from "../components/theme-button"
import '../App.css'
import NavigateButton from "../components/navigateButton"
import SearchBar from "../components/barraPesquisa"
import FilterBar from "../components/botãoFiltro"
import { useState } from "react"
import { Link } from 'react-router-dom';

export default function Inicio() {
  const [dark, setDark] = useState(false);
  const tema = dark ? 'temaClaro' : 'temaEscuro';
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Todos');

  return (
    <section id={tema}>
      <ThemeButton dark={dark} onToggle={() => setDark(!dark)} />
        <h1>LOJA DE BEBIDAS EBAAA UHUUL!</h1>
        <SearchBar search={search} setSearch={setSearch} />
        <FilterBar filter={filter} setFilter={setFilter} />
        <Link to="/Cadastro">
        <button>Cadastre-se</button>
        </Link>
    </section>

   

  )
}