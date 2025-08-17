let numeros = [2, 4, 6, 8, 10];

let quadrados = [];

for (let i = 0; i < numeros.length; i++) {
  let quadrado = numeros[i] * numeros[i]; // Calcula o quadrado do número atual
  quadrados.push(quadrado); // Adiciona o resultado ao novo vetor
}

console.log("Vetor original:", numeros);
console.log("Vetor dos quadrados:", quadrados);