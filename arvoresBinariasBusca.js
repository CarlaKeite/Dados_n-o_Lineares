//Inserção

function inserirBST(node, valor) {
    if (node === null) {
        return new Node(valor);
    }

    if (valor < node.valor) {
        node.left = inserirBST(node.left, valor);
    } else if (valor > node.valor) {
        node.right = inserirBST(node.right, valor);
    }

    return node;
}

//Busca

function buscarBST(node, valor) {
    if (node === null) return false;

    if (valor === node.valor) return true;

    if (valor < node.valor)
        return buscarBST(node.left, valor);
    else
        return buscarBST(node.right, valor);
}

//Remoção
function removerBST(node, valor) {
    if (node === null) return null;

    if (valor < node.valor) {
        node.left = removerBST(node.left, valor);
    } else if (valor > node.valor) {
        node.right = removerBST(node.right, valor);
    } else {

        // Caso 1: sem filhos
        if (node.left === null && node.right === null)
            return null;

        // Caso 2: um filho
        if (node.left === null) return node.right;
        if (node.right === null) return node.left;

        // Caso 3: dois filhos
        let sucessor = node.right;
        while (sucessor.left !== null)
            sucessor = sucessor.left;

        node.valor = sucessor.valor;
        node.right = removerBST(node.right, sucessor.valor);
    }

    return node;
}

