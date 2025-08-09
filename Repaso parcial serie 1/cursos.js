let contador = 0;

let notas_0_40 = 0;
let notas_41_70 = 0;
let notas_71_100 = 0;

let suma_0_40 = 0;
let suma_41_70 = 0;
let suma_71_100 = 0;

let sumaTotal = 0;

const cursosIngresados = [];

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('btnRegistrar').addEventListener('click', registrarNota);
});

function registrarNota() {
  const nombre = document.getElementById('nombreCurso').value.trim();
  const nota = parseFloat(document.getElementById('notaCurso').value);
  const resultado = document.getElementById('resultado');
  const listaCursos = document.getElementById('listaCursos');

  if (!nombre || isNaN(nota) || nota < 0 || nota > 100) {
    alert("Ingresa un nombre de curso válido y una nota entre 0 y 100.");
    return;
  }

  if (contador >= 15) {
    alert("Ya se han ingresado las 15 notas.");
    return;
  }

  contador++;
  cursosIngresados.push({ nombre, nota });

  if (nota <= 40) {
    notas_0_40++;
    suma_0_40 += nota;
  } else if (nota <= 70) {
    notas_41_70++;
    suma_41_70 += nota;
  } else {
    notas_71_100++;
    suma_71_100 += nota;
  }

  sumaTotal += nota;

  listaCursos.innerHTML = `
    <h3>Notas Registradas:</h3>
    <ul>
      ${cursosIngresados.map(c => `<li><strong>${c.nombre}:</strong> ${c.nota}</li>`).join('')}
    </ul>
  `;

  const promedio_71_100 = notas_71_100 > 0 ? (suma_71_100 / notas_71_100).toFixed(2) : 0;
  const promedioTotal = (sumaTotal / contador).toFixed(2);

  resultado.innerHTML = `
    <h3>Resumen Acumulado</h3>
    <p>Notas entre 0 y 40: ${notas_0_40}, suma: ${suma_0_40}</p>
    <p>Notas entre 41 y 70: ${notas_41_70}, suma: ${suma_41_70}</p>
    <p>Notas entre 71 y 100: ${notas_71_100}, suma: ${suma_71_100}</p>
    <hr>
    <p>Total de notas ingresadas: ${contador}</p>
    <p>Suma total de todas las notas: ${sumaTotal}</p>
    <p>Promedio de notas entre 71 y 100: ${promedio_71_100}</p>
    <p>Promedio general: ${promedioTotal}</p>
  `;
  if (contador === 15) {
    document.getElementById('btnRegistrar').disabled = true;
    alert("¡Se han registrado las 15 notas!");
  }
  document.getElementById('nombreCurso').value = '';
  document.getElementById('notaCurso').value = '';
  document.getElementById('nombreCurso').focus();
}
