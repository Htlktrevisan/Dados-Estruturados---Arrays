let matriculas = [101, 102, 103, 104, 105];
let notas = [8.5, 6.0, 9.0, 7.5, 5.5];

let somaDasNotas = 0;

for (let i = 0; i < notas.length; i++) {
  somaDasNotas = somaDasNotas + notas[i];
}

let mediaDaTurma = somaDasNotas / notas.length;

console.log("A média da turma é: " + mediaDaTurma.toFixed(2));
console.log("---"); 

console.log("Matrículas dos alunos com nota acima da média:");

for (let i = 0; i < notas.length; i++) {
  if (notas[i] > mediaDaTurma) {
    console.log(matriculas[i]);
  }
}