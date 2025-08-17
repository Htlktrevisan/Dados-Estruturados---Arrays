let alturas = [160, 172, 158, 180, 165];

let maiorAltura = alturas[0];

for (let i = 1; i < alturas.length; i++) {

    if (alturas[i] > maiorAltura) {

    maiorAltura = alturas[i];
  }
}

console.log("A maior altura do grupo é: " + maiorAltura + " cm.");