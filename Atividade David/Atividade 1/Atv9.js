let respostas = [1, 2, 3, 4, 5, 3, 2, 1, 5, 4, 1];

let contagemNota1 = 0;
let contagemNota2 = 0;
let contagemNota3 = 0;
let contagemNota4 = 0;
let contagemNota5 = 0;

for (let i = 0; i < respostas.length; i++) {
  let nota = respostas[i];

  if (nota === 1) {
    contagemNota1++;
  } else if (nota === 2) {
    contagemNota2++;
  } else if (nota === 3) {
    contagemNota3++;
  } else if (nota === 4) {
    contagemNota4++;
  } else if (nota === 5) {
    contagemNota5++;
  }
}

console.log("Contagem das notas:");
console.log("Nota 1: " + contagemNota1 + " vezes");
console.log("Nota 2: " + contagemNota2 + " vezes");
console.log("Nota 3: " + contagemNota3 + " vezes");
console.log("Nota 4: " + contagemNota4 + " vezes");
console.log("Nota 5: " + contagemNota5 + " vezes");