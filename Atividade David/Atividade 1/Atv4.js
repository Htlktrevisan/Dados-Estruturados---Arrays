let dias = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];

let diasInvertidos = [];

for (let i = dias.length - 1; i >= 0; i--) {
  diasInvertidos.push(dias[i]);
}

console.log("Vetor original:", dias);
console.log("Vetor invertido:", diasInvertidos);