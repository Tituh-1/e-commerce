import ThemeButton from "../components/theme-button";
import "../App.css";
import NavigateButton from "../components/navigateButton";
import SearchBar from "../components/barraPesquisa";
import FilterBar from "../components/botãoFiltro";
import { Link } from "react-router-dom";
import { useAuth } from "../context/compartilhar";
import { listarProdutos } from "../database/db";
import { useEffect, useState } from "react";
import ProdutoCard from "../components/ProdutoCard";
import Header from "../components/Header";

export default function Inicio() {
  const [dark, setDark] = useState(false);
  const tema = dark ? "temaClaro" : "temaEscuro";

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todos");
  const [produtos, setProdutos] = useState([]);

  const { cliente, logout } = useAuth();

  useEffect(() => {
    const carregarProdutos = async () => {
      const dados = await listarProdutos();
      setProdutos(dados);
    };

    carregarProdutos();
  }, []);

  const produtosFiltrados = produtos.filter((produto) => {
    const correspondePesquisa = produto.nome
      .toLowerCase()
      .includes(search.toLowerCase());

    const correspondeCategoria =
      filter === "Todos" || produto.categoria === filter;

    return correspondePesquisa && correspondeCategoria;
  });

  return (
    <section id={tema}>
      <ThemeButton
        dark={dark}
        onToggle={() => setDark(!dark)}
      />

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

      <NavigateButton path="/admin" nome="Tela de Admin" />

      <Header />

      <div className="Filtros">
        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <FilterBar
          filter={filter}
          setFilter={setFilter}
        />
      </div>

      <section className="catalogo">
        <div>
          <h1>Catálogo</h1>

          <div className="catalogo">
            {produtosFiltrados.length > 0 ? (
              produtosFiltrados.map((produto) => (
                <ProdutoCard
                  key={produto.id}
                  produto={produto}
                />
              ))
            ) : (
              <p>Nenhum produto encontrado.</p>
            )}
          </div>
        </div>
      </section>

      <NavigateButton />
    </section>
  );
}
