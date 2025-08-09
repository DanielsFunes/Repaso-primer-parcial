function mostrarEjercicioDiasMes() {
  document.getElementById("formDiasMes").style.display = "block";
  document.getElementById("resultadoDiasMes").innerHTML = "";
}

function calcularDiasMes() {
  const nombresMeses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  const mes = parseInt(document.getElementById("numeroMes").value);
  const año = parseInt(document.getElementById("anio").value);
  const resultado = document.getElementById("resultadoDiasMes");

  if (isNaN(mes) || mes < 1 || mes > 12 || isNaN(año) || año <= 0) {
    resultado.innerHTML = `<p style="color:red;">Entrada inválida. Ingrese un mes del 1 al 12 y un año mayor que 0.</p>`;
    return;
  }

  const nombreMes = nombresMeses[mes - 1];
  const dias = new Date(año, mes, 0).getDate();

  resultado.innerHTML = `
    <p><strong>Año:</strong> ${año}</p>
    <p><strong>Mes:</strong> ${nombreMes}</p>
    <p><strong>Días del mes:</strong> ${dias}</p>
  `;
}

function limpiarDiasMes() {
  document.getElementById("numeroMes").value = "";
  document.getElementById("anio").value = "";
  document.getElementById("resultadoDiasMes").innerHTML = "";
}
