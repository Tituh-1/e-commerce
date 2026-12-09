
import { useEffect, useState } from "react"
import { listarProdutos, excluirProduto } from "../database/db"

export default function ListaProdutosAdmin() {
    const [produtos, setProdutos] = useState([])

    const carregarProdutos = async () => {
        const dados = await listarProdutos()
        setProdutos(dados)
    }

    useEffect(() => {
        carregarProdutos()
    }, [])

    const deletarProduto = async (id) => {
        const confirmar = window.confirm("Deseja excluir este produto?")

        if (!confirmar) return

        await excluirProduto(id)
        await carregarProdutos()
    }

    return (
        <section>
            <h2>Gerenciar produtos</h2>

            {produtos.length === 0 ? (
                <p>Nenhum produto cadastrado.</p>
            ) : (
                <ul>
                    {produtos.map((produto) => (
                        <li key={produto.id}>
                            <strong>{produto.nome}</strong>
                            {" - "}
                            {Number(produto.preco).toLocaleString("pt-BR", {
                                style: "currency",
                                currency: "BRL"
                            })}
                            {" "}
                            <button onClick={() => deletarProduto(produto.id)}>
                                Excluir
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}
