let frutas = ["maçã", "banana", "maçã", "laranja", "banana"];

let frutasUnicas = [];

for (let i = 0; i < frutas.length; i++) {
  let frutaAtual = frutas[i];
  let jaExiste = false;

  for (let j = 0; j < frutasUnicas.length; j++) {
    if (frutaAtual === frutasUnicas[j]) {
      jaExiste = true;
      break; 
    }
  }

  if (!jaExiste) {
    frutasUnicas.push(frutaAtual);
  }
}

console.log("Vetor original:", frutas);
console.log("Vetor com frutas únicas:", frutasUnicas);