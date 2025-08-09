function mostrarEjercicioGasolina() {
  document.getElementById("formGasolina").style.display = "block";
  document.getElementById("resultadoGasolina").innerHTML = "";
}

function calcularGasolina() {
  const precios = {
    'A': 7.00,  // Magna
    'B': 7.50,  // Premium
    'C': 5.00   // Disel
  };

  const clave = document.getElementById("claveGasolina").value;
  const litros = parseFloat(document.getElementById("litrosGasolina").value);
  const resultado = document.getElementById("resultadoGasolina");

  if (!precios.hasOwnProperty(clave)) {
    resultado.innerHTML = "<p style='color:red;'>Tipo de gasolina inválido.</p>";
    return;
  }

  if (isNaN(litros) || litros <= 0) {
    resultado.innerHTML = "<p style='color:red;'>Cantidad de litros no válida.</p>";
    return;
  }

  const precioPorLitro = precios[clave];
  const importe = litros * precioPorLitro;

  resultado.innerHTML = `
    <p><strong>Tipo de gasolina:</strong> ${clave}</p>
    <p><strong>Litros:</strong> ${litros}</p>
    <p><strong>Precio por litro:</strong> $${precioPorLitro.toFixed(2)}</p>
    <p><strong>Total a pagar:</strong> $${importe.toFixed(2)}</p>
  `;
}

function limpiarGasolina() {
  document.getElementById("claveGasolina").value = "A";
  document.getElementById("litrosGasolina").value = "";
  document.getElementById("resultadoGasolina").innerHTML = "";
}