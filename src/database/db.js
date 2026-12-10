import { openDB } from "idb"

const dbPromise = openDB('meu-db', 3, {
  upgrade(db) {
    if (!db.objectStoreNames.contains('produtos')) {
      db.createObjectStore('produtos', {
         keyPath: 'id',
        autoIncrement: true 
        })
    }
    if (!db.objectStoreNames.contains('clientes')) {
      db.createObjectStore('clientes', {
        keyPath: 'email'
      })
    }
    if (!db.objectStoreNames.contains('carrinho')) {
      db.createObjectStore('carrinho', {
        keyPath: 'produtoId'
      })
    }
  }
})

export const salvarProduto = async (produto) => {
    const db = await dbPromise

    return await db.add('produtos', {
        ...produto,
        data: new Date().toISOString(),
        })
}
export const buscarProduto = async (id) => {
    const db = await dbPromise

    return await db.get('produtos', Number(id))
}

export const listarProdutos = async () => {
    const db = await dbPromise

    return await db.getAll('produtos')
}

export const excluirProduto = async (id) => {
    const db = await dbPromise

    return await db.delete('produtos', Number(id))
}

export const atualizarProduto = async (id, produto) => {
    const db = await dbPromise

    return await db.put('produtos', {
        ...produto,
        id: Number(id)
    })
}
export const salvarCliente = async (cliente) => {
    const db = await dbPromise

    return await db.add('clientes', {
        ...cliente,
        dataCadastro: new Date().toISOString()
    })
}

export const buscarCliente = async (email) => {
    const db = await dbPromise

    return await db.get('clientes', email)
}

export const salvarProdutosEmLote = async (produtos) => {
    const db = await dbPromise;
    const tx = db.transaction("produtos", "readwrite");

    try {
        const resultados = await Promise.all(
            produtos.map((produto) =>
                tx.store.add({
                    ...produto,
                    preco: Number(produto.preco),
                    data: new Date().toISOString()
                })
            )
        );

        await tx.done;
        return resultados;
    } catch (erro) {
        tx.abort();
        throw erro;
    }
};

export const adicionarAoCarrinho = async (produto) => {
    console.log("1. Produto recebido:", produto)

    const db = await dbPromise
    console.log("2. Banco encontrado:", db.objectStoreNames)

    try {
        const resultado = await db.put('carrinho', {
            produtoId: Number(produto.id),
            nome: produto.nome,
            preco: Number(produto.preco),
            quantidade: 1
        })

        console.log("3. Produto salvo! ID:", resultado)

        return resultado

    } catch (erro) {
        console.error("Erro ao salvar no carrinho:", erro)
        throw erro
    }
}
export const listarCarrinho = async () => {
    const db = await dbPromise

    return await db.getAll('carrinho')
}

export const atualizarQuantidade = async (produtoId, quantidade) => {
    const db = await dbPromise
    const item = await db.get('carrinho', Number(produtoId))
    if (!item) return
    // Se o item não existe no carrinho, não faz nada
    return await db.put('carrinho', {
        ...item,
        quantidade: quantidade
    })
}

export const removerDoCarrinho = async (produtoId) => {
    const db = await dbPromise

    return await db.delete('carrinho', Number(produtoId))
}
