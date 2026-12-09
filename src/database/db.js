import { openDB } from "idb"

const dbPromise = openDB('meu-db', 1, {
  upgrade(db) {
    if (!db.objectStoreNames.contains('produtos')) {
      db.createObjectStore('produtos', {
         keyPath: 'id',
        autoIncrement: true 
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
