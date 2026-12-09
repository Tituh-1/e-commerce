
import { Link } from "react-router-dom"

function ProdutoCard({ produto }) {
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

            <button type="button">
                Adicionar ao carrinho 
            </button>
        </div>
    )
}

export default ProdutoCard
