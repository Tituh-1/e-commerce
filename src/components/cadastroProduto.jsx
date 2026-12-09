
import { useState } from "react"
import { salvarProduto, salvarProdutosEmLote } from "../database/db"

export default function CadastroProduto() {
    const [nome, setNome] = useState("")
    const [foto, setFoto] = useState("")
    const [descricao, setDescricao] = useState("")
    const [preco, setPreco] = useState("")
    const [categoria, setCategoria] = useState("")
    const [lote, setLote] = useState("")

    const cadastrar = async (e) => {
        e.preventDefault()

        await salvarProduto({
            nome,
            foto,
            descricao,
            preco: Number(preco),
            categoria
        })

        alert("Produto cadastrado!")

        setNome("")
        setFoto("")
        setDescricao("")
        setPreco("")
        setCategoria("")
    }

    const cadastrarLote = async (e) => {
        e.preventDefault()

        try {
            const produtos = JSON.parse(lote)

            if (!Array.isArray(produtos) || produtos.length === 0) {
                throw new Error("Informe uma lista de produtos.")
            }

            for (const produto of produtos) {
                if (
                    !produto.nome?.trim() ||
                    !produto.foto?.trim() ||
                    !produto.descricao?.trim() ||
                    produto.preco === undefined ||
                    produto.preco === "" ||
                    !Number.isFinite(Number(produto.preco)) ||
                    Number(produto.preco) < 0 ||
                    !produto.categoria?.trim()
                ) {
                    throw new Error("Existem produtos com campos inválidos.")
                }
            }

            await salvarProdutosEmLote(produtos)

            alert(`${produtos.length} produtos cadastrados!`)
            setLote("")

        } catch (erro) {
            alert("Erro no cadastro em lote: " + erro.message)
        }
    }

    return (
        <div>
            <h1>Cadastrar produto</h1>

            {/* Cadastro individual */}
            <form onSubmit={cadastrar}>
                <input
                    type="text"
                    placeholder="Nome do produto"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Caminho da foto"
                    value={foto}
                    onChange={(e) => setFoto(e.target.value)}
                    required
                />

                <textarea
                    placeholder="Descrição"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Preço"
                    step="0.01"
                    min="0"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                    required
                />

                <select
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    required
                >
                    <option value="">Selecione uma categoria</option>
                    <option value="Refrigerantes">Refrigerantes</option>
                    <option value="Energéticos">Energéticos</option>
                    <option value="Sucos">Sucos</option>
                    <option value="Águas">Águas</option>
                </select>

                <button type="submit">
                    Cadastrar produto
                </button>
            </form>

            <hr />

            {/* Cadastro em lote */}
            <h2>Cadastro em lote</h2>

            <p>
                Cole abaixo uma lista de produtos no formato JSON.
            </p>

            <form onSubmit={cadastrarLote}>
                <textarea
                    placeholder="Cole seu JSON aqui..."
                    value={lote}
                    onChange={(e) => setLote(e.target.value)}
                    rows={12}
                    style={{ width: "100%" }}
                    required
                />

                <button type="submit">
                    Cadastrar todos os produtos
                </button>
            </form>
        </div>
    )
}
