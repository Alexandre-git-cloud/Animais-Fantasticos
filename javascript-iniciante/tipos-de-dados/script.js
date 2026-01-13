var brasilCampeao = [1959, 1962, 1970, 1994, 2002];

for (var i = 0; i < brasilCampeao.length; i++) {
  console.log("O Brasil ganhou a copa de " + brasilCampeao[i]);
}

var frutas = ["Banana", "Maçã", "Pera", "Uva", "Melancia"];
for (var fruta = 0; fruta < frutas.length; fruta++) {
  console.log(frutas[fruta]);
  if (frutas[fruta] === "Pera") {
    break;
  }
}
var ultimaFruta = frutas[frutas.length - 1];
