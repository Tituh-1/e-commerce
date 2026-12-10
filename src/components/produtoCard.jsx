import { Link } from "react-router-dom"
import { adicionarAoCarrinho } from "../database/db"

function ProdutoCard({ produto }) {

    const handleAdicionar = async () => {
        try {
            await adicionarAoCarrinho(produto)

            alert(`${produto.nome} adicionado ao carrinho!`)
        } catch (erro) {
            console.error("Erro ao adicionar:", erro)
            alert("Erro ao adicionar produto.")
        }
    }

    return (
        <div className="produto-card">
            <Link
                to={`/produto/${produto.id}`}
                className="produto-link"
            >
                <img
                    src={produto.foto}
                    alt={produto.nome}
                    width="150"
                />

                <h3>{produto.nome}</h3>
                <p>{produto.descricao}</p>
                <span>{produto.categoria}</span>

                <h2>
                    R$ {Number(produto.preco).toFixed(2)}
                </h2>
            </Link>

            <button
                type="button"
                onClick={handleAdicionar}
            >
                Adicionar ao carrinho
            </button>
        </div>
    )
}

export default ProdutoCard