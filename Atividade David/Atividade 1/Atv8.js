let cidades = ["São Paulo", "Curitiba", "Florianópolis", "Recife"];

let cidadeProcurada = "Florianópolis";
let encontrada = false; 

for (let i = 0; i < cidades.length; i++) {
  if (cidades[i] === cidadeProcurada) {
    encontrada = true; 
    break; 
  }
}

if (encontrada) {
  console.log("A cidade '" + cidadeProcurada + "' foi encontrada no vetor!");
} else {
  console.log("A cidade '" + cidadeProcurada + "' não foi encontrada.");
}