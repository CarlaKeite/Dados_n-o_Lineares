//Lista de Adjacência + DFS + BFS
class Grafo {
    constructor() {
        this.lista = {};
    }

    adicionarVertice(v) {
        if (!this.lista[v]) this.lista[v] = [];
    }

    adicionarAresta(v1, v2) {
        this.lista[v1].push(v2);
        this.lista[v2].push(v1);
    }

    DFS(inicio, visitado = {}) {
        if (!inicio) return;
        visitado[inicio] = true;
        console.log(inicio);

        for (let vizinho of this.lista[inicio]) {
            if (!visitado[vizinho])
                this.DFS(vizinho, visitado);
        }
    }

    BFS(inicio) {
        let fila = [inicio];
        let visitado = {};
        visitado[inicio] = true;

        while (fila.length > 0) {
            let atual = fila.shift();
            console.log(atual);

            for (let vizinho of this.lista[atual]) {
                if (!visitado[vizinho]) {
                    visitado[vizinho] = true;
                    fila.push(vizinho);
                }
            }
        }
    }
}