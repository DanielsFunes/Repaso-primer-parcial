let datosDepartamentos = {
  huehuetenango: { total: 0, mayores: 0, menores: 0, sumaEdades: 0 },
  quetzaltenango: { total: 0, mayores: 0, menores: 0, sumaEdades: 0 },
  guatemala: { total: 0, mayores: 0, menores: 0, sumaEdades: 0 }
};

let totalCiudadanos = 0;
let sumaTotalEdades = 0;

function mostrarEjercicioCiudadanos() {
  document.getElementById("formCiudadanos").style.display = "block";
  document.getElementById("mensajeCiudadano").innerHTML = "";
  document.getElementById("resumenCiudadanos").innerHTML = "";
}

function registrarCiudadano() {
  const depto = document.getElementById("departamento").value;
  const edad = parseInt(document.getElementById("edad").value);
  const mensaje = document.getElementById("mensajeCiudadano");

  if (isNaN(edad) || edad < 0) {
    mensaje.innerHTML = `<p style="color: red;">Edad no válida. Intente nuevamente.</p>`;
    return;
  }

  datosDepartamentos[depto].total++;
  datosDepartamentos[depto].sumaEdades += edad;
  totalCiudadanos++;
  sumaTotalEdades += edad;

  if (edad >= 18) {
    datosDepartamentos[depto].mayores++;
    mensaje.innerHTML = `<p style="color: green;">Usted puede votar.</p>`;
  } else {
    datosDepartamentos[depto].menores++;
    mensaje.innerHTML = `<p style="color: orange;">Usted NO puede votar porque es menor de edad.</p>`;
  }

  document.getElementById("edad").value = "";
}

function mostrarResumenCiudadanos() {
  let resumen = "<h3>Estadísticas por Departamento</h3>";

  for (let depto in datosDepartamentos) {
    let datos = datosDepartamentos[depto];
    let promedioEdad = datos.total > 0 ? (datos.sumaEdades / datos.total).toFixed(2) : "N/A";

    resumen += `
      <p><strong>Departamento:</strong> ${depto.charAt(0).toUpperCase() + depto.slice(1)}</p>
      <ul>
        <li>Total ciudadanos: ${datos.total}</li>
        <li>Mayores de edad: ${datos.mayores}</li>
        <li>Menores de edad: ${datos.menores}</li>
        <li>Promedio de edad: ${promedioEdad}</li>
      </ul>
    `;
  }

  let promedioGeneral = totalCiudadanos > 0 ? (sumaTotalEdades / totalCiudadanos).toFixed(2) : "N/A";

  resumen += `<h3>Estadísticas Generales</h3>
    <p>Total de ciudadanos registrados: <strong>${totalCiudadanos}</strong></p>
    <p>Promedio general de edad: <strong>${promedioGeneral}</strong></p>
  `;

  document.getElementById("resumenCiudadanos").innerHTML = resumen;
}

function reiniciarCiudadanos() {
  datosDepartamentos = {
    huehuetenango: { total: 0, mayores: 0, menores: 0, sumaEdades: 0 },
    quetzaltenango: { total: 0, mayores: 0, menores: 0, sumaEdades: 0 },
    guatemala: { total: 0, mayores: 0, menores: 0, sumaEdades: 0 }
  };

  totalCiudadanos = 0;
  sumaTotalEdades = 0;

  document.getElementById("mensajeCiudadano").innerHTML = "";
  document.getElementById("resumenCiudadanos").innerHTML = "";
  document.getElementById("edad").value = "";
}
