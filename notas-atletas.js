let atletas = [
    {
        nome: "Cesar Abascal",
        notas: [10, 9.34, 8.42, 10, 7.88]
    },
    {
        nome: "Fernando Puntel",
        notas: [8, 10, 10, 7, 9.33]
    },
    {
        nome: "Daiane Jelinsky",
        notas: [7, 10, 9.5, 9.5, 8]
    },
    {
        nome: "Bruno Castro",
        notas: [10, 10, 10, 9, 9.5]
    }
];

//  laço for para percorrer todos os itens da matriz de objetos:

function calcularMedia(atletas) {
    for (let i = 0; i < atletas.length; i++) {
        let notas = atletas[i].notas;

        notas = notas.sort((a, b) => a - b);       // método .sort() para ordenar as matrizes

        let notasComputadas = notas.slice(1, 4);   // Elimina a maior e a menor nota

        let soma = 0;                              //realizar a soma dos valores da média
        notasComputadas.forEach(function (nota) {
            soma = soma + nota;
        });

        let media = soma / notasComputadas.length; //cálculo da média

        console.log("Atleta: " + atletas[i].nome);
        console.log("Notas Obtidas: " + atletas[i].notas.join(","));
        console.log("Média Válida: " + media);

    }
}

calcularMedia(atletas);