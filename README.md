# Sistema de Cálculo de Média -- Ginástica Artística

Este projeto calcula a média válida das notas atribuídas por cinco
jurados a vários atletas em uma competição de ginástica artística.\
A regra determina que a **maior e a menor nota devem ser
desconsideradas**, utilizando apenas as três notas intermediárias para o
cálculo final.

------------------------------------------------------------------------

## 📌 Funcionalidades

-   Recebe uma lista de atletas com seus respectivos nomes e 5 notas.
-   Ordena as notas.
-   Remove a maior e a menor nota.
-   Calcula a média das 3 notas restantes.
-   Exibe:
    -   Nome do atleta\
    -   Notas obtidas\
    -   Média válida

------------------------------------------------------------------------

## 🧮 Exemplo de Entrada

``` javascript
let atletas = [
  {
    nome: "Cesar Abascal",
    notas: [10, 9.34, 8.42, 10, 7.88]
  },
  {
    nome: "Fernando Puntel",
    notas:  [8, 10, 10, 7, 9.33]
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
```

------------------------------------------------------------------------

## 🧠 Lógica Utilizada

1.  Ordenar as notas com `.sort()`.
2.  Remover a maior e a menor nota usando `.slice(1, 4)`.
3.  Somar as 3 notas do meio com `.forEach()`.
4.  Calcular a média.
5.  Exibir no console.

------------------------------------------------------------------------

## 🖥️ Código Final

``` javascript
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
    console.log(`Notas Obtidas: ${atleta.notas.join(",")}`);
    console.log(`Média Válida: ${media}`);
    console.log("");
  }
}

calcularMedias(atletas);
```

------------------------------------------------------------------------

## 🚀 Como Executar

1.  Copie o código para um arquivo `.js`

2.  Execute usando Node.js:

    ``` bash
    node arquivo.js
    ```

3.  Veja o resultado no console.

------------------------------------------------------------------------

## 📄 Licença

Este projeto é livre para uso e aprendizado.
