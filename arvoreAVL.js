//Implementação com rotações básicas
class NodeAVL {
    constructor(valor) {
        this.valor = valor;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

function altura(node) {
    return node ? node.height : 0;
}

function atualizarAltura(node) {
    node.height = 1 + Math.max(altura(node.left), altura(node.right));
}

function fatorBalanceamento(node) {
    return altura(node.left) - altura(node.right);
}

function rotacaoDireita(y) {
    let x = y.left;
    let T2 = x.right;

    x.right = y;
    y.left = T2;

    atualizarAltura(y);
    atualizarAltura(x);

    return x;
}

function rotacaoEsquerda(x) {
    let y = x.right;
    let T2 = y.left;

    y.left = x;
    x.right = T2;

    atualizarAltura(x);
    atualizarAltura(y);

    return y;
}

function inserirAVL(node, valor) {
    if (!node) return new NodeAVL(valor);

    if (valor < node.valor)
        node.left = inserirAVL(node.left, valor);
    else if (valor > node.valor)
        node.right = inserirAVL(node.right, valor);
    else
        return node;

    atualizarAltura(node);

    let balance = fatorBalanceamento(node);

    // Casos de rotação
    if (balance > 1 && valor < node.left.valor)
        return rotacaoDireita(node);

    if (balance < -1 && valor > node.right.valor)
        return rotacaoEsquerda(node);

    if (balance > 1 && valor > node.left.valor) {
        node.left = rotacaoEsquerda(node.left);
        return rotacaoDireita(node);
    }

    if (balance < -1 && valor < node.right.valor) {
        node.right = rotacaoDireita(node.right);
        return rotacaoEsquerda(node);
    }

    return node;
}

