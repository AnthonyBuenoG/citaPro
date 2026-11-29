
import test from 'node:test';
import assert from 'node:assert/strict';

import { validarCita } from './validacionCita.js';

const fechaMinima = '2026-11-28';

const citaValida = {
  cliente: 'Laura Méndez',
  servicio: 'Consulta General',
  fecha: '2026-11-28',
  hora: '10:30'
};

test('Debe aceptar una cita con todos los datos correctos', () => {
  assert.equal(validarCita(citaValida, fechaMinima), '');
});

test('Debe rechazar una cita cuando el nombre está vacío', () => {
  const cita = { ...citaValida, cliente: '   ' };

  assert.equal(
    validarCita(cita, fechaMinima),
    'Ingresa el nombre del cliente.'
  );
});

test('Debe aceptar un nombre con exactamente dos caracteres', () => {
  const cita = { ...citaValida, cliente: 'Al' };

  assert.equal(validarCita(cita, fechaMinima), '');
});
