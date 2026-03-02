//Estrutura da árvore binária

class Node {
    constructor(valor) {
        this.valor = valor;
        this.left = null;
        this.right = null;
    }
}

//Percursos In-Order (Esq → Raiz → Dir)

function inOrder(node) {
    if (node !== null) {
        inOrder(node.left);
        console.log(node.valor);
        inOrder(node.right);
    }
}

//Pre-Order (Raiz → Esq → Dir)

function preOrder(node) {
    if (node !== null) {
        console.log(node.valor);
        preOrder(node.left);
        preOrder(node.right);
    }
}

//Post-Order (Esq → Dir → Raiz)

function postOrder(node) {
    if (node !== null) {
        postOrder(node.left);
        postOrder(node.right);
        console.log(node.valor);
    }
}

//ÁRVORE BINÁRIA DE BUSCA (BST) Inserção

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

//Remocao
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