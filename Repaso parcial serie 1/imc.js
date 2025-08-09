document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btnCalcular").addEventListener("click", calcularIMC);
  document.getElementById("btnLimpiar").addEventListener("click", limpiarIMC);
});

function calcularIMC() {
  const peso = parseFloat(document.getElementById('peso').value);
  const altura = parseFloat(document.getElementById('altura').value);
  const resultado = document.getElementById('resultado');

  if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
    resultado.innerHTML = `<p style="color:red">Por favor, ingresa valores válidos.</p>`;
    return;
  }

  const imc = peso / (altura * altura);
  let clasificacion = "";

  if (imc < 16) {
    clasificacion = "criterio de ingreso en hospital";
  } else if (imc >= 16 && imc < 17) {
    clasificacion = "infrapeso";
  } else if (imc >= 17 && imc < 18) {
    clasificacion = "bajo peso";
  } else if (imc >= 18 && imc < 25) {
    clasificacion = "peso normal (saludable)";
  } else if (imc >= 25 && imc < 30) {
    clasificacion = "sobrepeso (obesidad grado I)";
  } else if (imc >= 30 && imc < 35) {
    clasificacion = "sobrepeso crónico (obesidad grado II)";
  } else if (imc >= 35 && imc < 40) {
    clasificacion = "sobrepeso premórbido (obesidad grado III)";
  } else {
    clasificacion = "sobrepeso mórbido (obesidad grado IV)";
  }

  resultado.innerHTML = `
    <p>Tu peso es de <strong>${peso} kg</strong>.</p>
    <p>Tu altura es de <strong>${altura} m</strong>.</p>
    <p>Tu IMC es <strong>${imc.toFixed(2)}</strong>, lo que indica <strong>${clasificacion}</strong>.</p>
  `;
}

function limpiarIMC() {
  document.getElementById('peso').value = '';
  document.getElementById('altura').value = '';
  document.getElementById('resultado').innerHTML = '';
}
