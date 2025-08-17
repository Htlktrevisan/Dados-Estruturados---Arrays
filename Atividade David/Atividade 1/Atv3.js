let tempos = [12, 15, 10, 14, 13];

let somaDosTempos = 0;

for (let i = 0; i < tempos.length; i++) {
  somaDosTempos = somaDosTempos + tempos[i];
}

let media = somaDosTempos / tempos.length;

console.log("A média dos tempos é: " + media + " minutos.");