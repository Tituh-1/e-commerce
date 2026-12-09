import { openDB } from "idb"

const dbPromise = openDB('meu-db', 2, {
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


