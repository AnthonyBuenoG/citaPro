
import fs from 'node:fs';
import { performance } from 'node:perf_hooks';
import { validarCita } from './validacionCita.js';

const fechaMinima = '2026-11-28';

const citaBase = {
  cliente: 'Laura Méndez',
  servicio: 'Consulta General',
  fecha: '2026-11-29',
  hora: '10:30'
};

const casos = [
  { entrada: { ...citaBase }, esperado: '' },
  { entrada: { ...citaBase, cliente: '   ' }, esperado: 'Ingresa el nombre del cliente.' },
  { entrada: { ...citaBase, cliente: 'A' }, esperado: 'El nombre debe contener al menos 2 caracteres.' },
  { entrada: { ...citaBase, servicio: 'Masajes' }, esperado: 'Selecciona un servicio válido.' },
  { entrada: { ...citaBase, fecha: '2026-02-30' }, esperado: 'Ingresa una fecha válida.' },
  { entrada: { ...citaBase, fecha: '2026-11-27' }, esperado: 'No puedes registrar citas en fechas anteriores.' },
  { entrada: { ...citaBase, hora: '25:00' }, esperado: 'Ingresa una hora válida.' },
  { entrada: { ...citaBase, cliente: 'Al' }, esperado: '' },
  { entrada: { ...citaBase, servicio: 'Asesoría' }, esperado: '' },
  { entrada: { ...citaBase, hora: '23:59' }, esperado: '' }
];

const resultados = [];
const registros = [];

for (let i = 0; i < casos.length; i++) {
  const id = `caso-${String(i + 1).padStart(2, '0')}`;
  const { entrada, esperado } = casos[i];

  registros.push(`${new Date().toISOString()} ${id} inicio entrada=${JSON.stringify(entrada)}`);

  const inicio = performance.now();
  let obtenido;

  try {
    obtenido = validarCita(entrada, fechaMinima);
  } catch (error) {
    obtenido = `ERROR: ${error.message}`;
  }

  const duracion = performance.now() - inicio;
  const correcto = obtenido === esperado;

  registros.push(
    `${new Date().toISOString()} ${id} fin obtenido=${JSON.stringify(obtenido)} correcto=${correcto} ms=${duracion.toFixed(6)}`
  );

  resultados.push({
    id,
    entrada: JSON.stringify(entrada),
    esperado,
    obtenido,
    correcto,
    duracion
  });
}

const escapar = valor =>
  `"${String(valor).replaceAll('"', '""')}"`;

const encabezado = 'id,entrada,esperado,obtenido,correcto,duracion_ms';

const filas = resultados.map(r =>
  [r.id, r.entrada, r.esperado, r.obtenido, r.correcto, r.duracion.toFixed(6)]
    .map(escapar)
    .join(',')
);

fs.writeFileSync('resultados.csv', [encabezado, ...filas].join('\n'), 'utf8');
fs.writeFileSync('ejecuciones.log', registros.join('\n'), 'utf8');

const aciertos = resultados.filter(r => r.correcto).length;
const promedio = resultados.reduce((total, r) => total + r.duracion, 0) / 10;

console.log(`Casos correctos: ${aciertos}/10 (${aciertos * 10}%)`);
console.log(`Casos incorrectos: ${10 - aciertos}`);
console.log(`Tiempo promedio: ${promedio.toFixed(6)} ms`);
console.log('Archivos generados: resultados.csv y ejecuciones.log');
