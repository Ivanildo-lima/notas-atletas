let atletas = [
    {
        nome: "Luiz Cardoso",
        notas: [10, 8, 7.50, 9, 10]
    },
    {
        nome: "Andre Lima",
        notas: [7, 9.45, 10, 8.35, 9]
    },
    {
        nome: "Pedro Silva",
        notas: [9.50, 10, 10, 8, 9.50]
    },
    {
        nome: "Felipe Sousa",
        notas: [10, 9, 7.50, 8.45, 8]
    },
    {
        nome: "Gilmar Matos",
        notas: [9, 10, 8, 7.45, 8]
    }
];

function calcularMedias(listaAtletas) {
    for (let i = 0; i < listaAtletas.length; i++) {
        let atleta = listaAtletas[i];
        let notas = [...atleta.notas];
        
        notas.sort((a, b) => a - b);

        let notasComputadas = notas.slice(1, 4);

        let soma = 0;
        notasComputadas.forEach(nota => soma += nota);
        
        let media = soma / notasComputadas.length;

        console.log(`Atleta: ${atleta.nome}`);
        console.log(`Notas obtidas: ${atleta.notas.join(",")}`);
        console.log(`Média válida: ${media}`);
        console.log("");

    }
}

calcularMedias(atletas)