import "bootstrap";
import "./style.css";

let numerosAleatorios = ["1","2","3","4","5","6","7","8","9","J","K","Q"];
let simbolos = ["♦", "♥" ,"♠","♣"];

function generarCarta() {

  let randomnumeros = Math.floor(Math.random() * numerosAleatorios.length);
  let randomsimbolos = Math.floor(Math.random() * simbolos.length);

  let resultadosnum = numerosAleatorios[randomnumeros];
  let resultadosim = simbolos[randomsimbolos];

  let topleft = document.getElementsByClassName("top-left")[0];
  let bottomright = document.getElementsByClassName("bottom-right")[0];
  let center = document.getElementsByClassName("center")[0];

  topleft.innerHTML = resultadosnum + " " + resultadosim;
  bottomright.innerHTML = resultadosnum + " " + resultadosim;
  center.innerHTML = resultadosim;

  let colorFinal;

  if (resultadosim === "♥" || resultadosim === "♦") {
    colorFinal = "red";
  } else {
    colorFinal = "black";
  }

  topleft.style.color = colorFinal;
  bottomright.style.color = colorFinal;
  center.style.color = colorFinal;
}

generarCarta();

document.getElementById("newCard").addEventListener("click", generarCarta);