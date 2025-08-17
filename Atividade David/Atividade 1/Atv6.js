let precos = [10, 20, 30, 40, 50];

let precosAumentados = [];

const fatorAumento = 1.10;

for (let i = 0; i < precos.length; i++) {
  let novoPreco = precos[i] * fatorAumento;
  precosAumentados.push(novoPreco);
}

console.log("Preços originais:", precos);
console.log("Preços com 10% de aumento:", precosAumentados);