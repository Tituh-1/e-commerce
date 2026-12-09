
import { useEffect, useState } from "react"
import {
    listarProdutos,
    excluirProduto,
    atualizarProduto
} from "../database/db"

export default function ListaProdutosAdmin() {
    const [produtos, setProdutos] = useState([])
    const [editando, setEditando] = useState(null)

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

    const iniciarEdicao = (produto) => {
        setEditando({ ...produto })
    }

    const salvarEdicao = async (e) => {
        e.preventDefault()

        try {
            await atualizarProduto(editando.id, {
                nome: editando.nome,
                foto: editando.foto,
                descricao: editando.descricao,
                preco: Number(editando.preco),
                categoria: editando.categoria
            })

            alert("Produto atualizado!")
            setEditando(null)
            await carregarProdutos()

        } catch (erro) {
            alert("Erro ao atualizar produto: " + erro.message)
        }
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

                            <button
                                onClick={() => iniciarEdicao(produto)}
                            >
                                Editar
                            </button>

                            <button
                                onClick={() => deletarProduto(produto.id)}
                            >
                                Excluir
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {editando && (
                <div>
                    <hr />
                    <h3>Editando: {editando.nome}</h3>

                    <form onSubmit={salvarEdicao}>
                        <input
                            type="text"
                            placeholder="Nome"
                            value={editando.nome}
                            onChange={(e) => setEditando({
                                ...editando,
                                nome: e.target.value
                            })}
                            required
                        />

                        <input
                            type="text"
                            placeholder="Caminho da foto"
                            value={editando.foto}
                            onChange={(e) => setEditando({
                                ...editando,
                                foto: e.target.value
                            })}
                            required
                        />

                        <textarea
                            placeholder="Descrição"
                            value={editando.descricao}
                            onChange={(e) => setEditando({
                                ...editando,
                                descricao: e.target.value
                            })}
                            required
                        />

                        <input
                            type="number"
                            placeholder="Preço"
                            min="0"
                            step="0.01"
                            value={editando.preco}
                            onChange={(e) => setEditando({
                                ...editando,
                                preco: e.target.value
                            })}
                            required
                        />

                        <select
                            value={editando.categoria}
                            onChange={(e) => setEditando({
                                ...editando,
                                categoria: e.target.value
                            })}
                            required
                        >
                            <option value="Refrigerantes">Refrigerantes</option>
                            <option value="Energéticos">Energéticos</option>
                            <option value="Sucos">Sucos</option>
                            <option value="Águas">Águas</option>
                        </select>

                        <button type="submit">
                            Salvar alterações
                        </button>

                        <button
                            type="button"
                            onClick={() => setEditando(null)}
                        >
                            Cancelar
                        </button>
                    </form>
                </div>
            )}
        </section>
    )
}
