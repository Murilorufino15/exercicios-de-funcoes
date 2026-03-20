let nomes = ["Kessia", "Fernanda", "Maria", "Eduarda", "Murilo"]

for (let i = 0; i < nomes.length; i++) {
    console.log(i + " - " + nomes[i]);
}

// ----------- // ---------------------// ------------ //

let cores = ["Azul", "Vermelho", "Branco", "Roxo"]

for (let i = 0; i < cores.length; i++){
    console.log(" A cor " + cores[i] + " está na posição " + i )
}

// ----------- // ---------------------// ------------ //

let numero = [1, 2, 3, 4, 5]

console.log("Primeiro:", + numero[0])
console.log("Ultimo: " + numero[4])

// ----------- // ---------------------// ------------ //

let frutas = ["Abacate", "Melão", "Morango"]

console.log("Quantidade de frutas: " + frutas.length)

// ----------- // ---------------------// ------------ //

let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

for (let i = 0; i < numeros.length; i++) {
    if (i % 2 === 0) {
        console.log(numeros[i]);
    }
}

// ----------- // ---------------------// ------------ //

let numeros1 = [10, 20, 30, 40, 50]

let resultado = numeros1.map((num, i) => {
    return (i + 1) + "º número: " + num;
});

console.log(resultado);

// ----------- // ---------------------// ------------ //