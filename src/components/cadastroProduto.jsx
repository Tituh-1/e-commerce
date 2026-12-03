
import { useState } from "react"
import { salvarProduto } from "../database/db"
//TAMBÉM TEMPORARIOOOO (ou será que não?)
export default function CadastroProduto() {

    const [nome, setNome] = useState("")
    const [foto, setFoto] = useState("")
    const [descricao, setDescricao] = useState("")
    const [preco, setPreco] = useState("")
    const [categoria, setCategoria] = useState("")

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

    return (
        <div>
            <h1>Cadastrar produto</h1>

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
        </div>
    )
}


