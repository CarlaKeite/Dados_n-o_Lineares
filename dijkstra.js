function dijkstra(grafo, inicio) {
    let dist = {};
    let visitado = {};
    let fila = [];

    for (let v in grafo) {
        dist[v] = Infinity;
    }

    dist[inicio] = 0;
    fila.push({ vertice: inicio, distancia: 0 });

    while (fila.length > 0) {
        fila.sort((a, b) => a.distancia - b.distancia);
        let { vertice } = fila.shift();

        if (!visitado[vertice]) {
            visitado[vertice] = true;

            for (let vizinho of grafo[vertice]) {
                let novaDist = dist[vertice] + vizinho.peso;

                if (novaDist < dist[vizinho.no]) {
                    dist[vizinho.no] = novaDist;
                    fila.push({ vertice: vizinho.no, distancia: novaDist });
                }
            }
        }
    }

    return dist;
}