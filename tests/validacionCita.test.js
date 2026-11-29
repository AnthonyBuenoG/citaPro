
import test from 'node:test';
import assert from 'node:assert/strict';

import { validarCita } from '../src/services/validacionCita.js';

const fechaMinima = '2026-11-28';

const citaValida = {
  cliente: 'Laura Méndez',
  servicio: 'Consulta General',
  fecha: '2026-11-28',
  hora: '10:30'
};

// PRUEBA 1: Caso normal
test('Debe aceptar una cita con todos los datos correctos', () => {
  const resultado = validarCita(citaValida, fechaMinima);

  assert.equal(resultado, 'ERROR CONTROLADO');
});

// PRUEBA 2: Dato inválido
test('Debe rechazar una cita cuando el nombre está vacío', () => {
  const cita = {
    ...citaValida,
    cliente: '   '
  };

  const resultado = validarCita(cita, fechaMinima);

  assert.equal(resultado, 'Ingresa el nombre del cliente.');
});

// PRUEBA 3: Caso límite
test('Debe aceptar un nombre con exactamente dos caracteres', () => {
  const cita = {
    ...citaValida,
    cliente: 'Al'
  };

  const resultado = validarCita(cita, fechaMinima);

  assert.equal(resultado, '');
});
