function calcularSumaYPromedio() {
  let numero;
  let sumaImpares = 0;
  let sumaPares = 0;
  let conteoPares = 0;
  do {
    numero = parseInt(prompt("Ingrese un número entero positivo (0 para terminar):"));
    if (isNaN(numero) || numero < 0) {
      alert("⚠️ Por favor, ingrese un número válido positivo.");
      continue;
    }
    if (numero === 0) break;
    if (numero % 2 === 0) {
      sumaPares += numero;
      conteoPares++;
    } else {
      sumaImpares += numero;
    }
  } while (numero !== 0);
  let promedioPares = conteoPares > 0 ? (sumaPares / conteoPares).toFixed(2) : 0;
  document.getElementById("resultado").innerHTML = `
    🔢 Suma de números impares: <strong>${sumaImpares}</strong><br>
    🧮 Promedio de números pares: <strong>${promedioPares}</strong>
  `;
}