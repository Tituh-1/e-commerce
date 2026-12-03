function ProdutoCard({ produto }) {
    return (
        <div className="produto-card">
            <img src={produto.foto} alt={produto.nome} width="150"/>
            <h3>{produto.nome}</h3>
            <p>{produto.descricao}</p>
            <span>{produto.categoria}</span>
            <h2> R$ {Number(produto.preco).toFixed(2)}</h2>
        </div>
    )
}

export default ProdutoCard
