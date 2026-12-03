import ThemeButton from "../components/theme-button"
import '../App.css'
import NavigateButton from "../components/navigateButton"
import SearchBar from "../components/barraPesquisa"
import FilterBar from "../components/botãoFiltro"
import { listarProdutos } from "../database/db"
import { useEffect, useState } from "react"
import ProdutoCard from "../components/ProdutoCard"


export default function Inicio() {
  const [dark, setDark] = useState(false);
  const tema = dark ? 'temaClaro' : 'temaEscuro';
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('Todos');


  const [produtos, setProdutos] = useState([])

    useEffect(() => {
        const carregarProdutos = async () => {
            const dados = await listarProdutos()
            setProdutos(dados)
        }

        carregarProdutos()
    }, [])

  return (
    <section id={tema}>
      <ThemeButton dark={dark} onToggle={() => setDark(!dark)} />
        <NavigateButton path="/cad" nome="Cadastrar Produto" />

        <h1>LOJA DE BEBIDAS EBAAA UHUUL!</h1>
        {/* PESQUISA E FILTROS AINDA NÂO FUNCIONAM */}
      <div className="Filtros">
        <SearchBar search={search} setSearch={setSearch} />
        <FilterBar filter={filter} setFilter={setFilter} />
      </div>
        <section className="catalogo">
           <div>
            <h1>Catálogo</h1>

            <div className="catalogo">
                {produtos.map((produto) => (
                    <ProdutoCard
                        key={produto.id}
                        produto={produto}
                    />
                ))}
            </div>
        </div>
          </section>
    </section>
  )
}