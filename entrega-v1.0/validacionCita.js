
export const serviciosPermitidos = [
  'Consulta General',
  'Asesoría',
  'Soporte Técnico',
  'Otro'
];

// Obtener la fecha actual
export function obtenerFechaActual() {
  const fecha = new Date();

  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');

  return `${anio}-${mes}-${dia}`;
}

// Comprobar que la fecha exista realmente
export function validarFecha(fecha) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return false;
  }

  const [anio, mes, dia] = fecha.split('-').map(Number);

  const fechaComprobada = new Date(anio, mes - 1, dia);

  return (
    fechaComprobada.getFullYear() === anio &&
    fechaComprobada.getMonth() === mes - 1 &&
    fechaComprobada.getDate() === dia
  );
}

// Validar los datos de una cita
export function validarCita(formulario, fechaMinima = obtenerFechaActual()) {
  const cliente = formulario.cliente.trim();

  if (!cliente) {
    return 'Ingresa el nombre del cliente.';
  }

  if (cliente.length < 2) {
    return 'El nombre debe contener al menos 2 caracteres.';
  }

  if (/[\u0000-\u001F\u007F]/.test(cliente)) {
    return 'El nombre contiene caracteres no permitidos.';
  }

  if (!serviciosPermitidos.includes(formulario.servicio)) {
    return 'Selecciona un servicio válido.';
  }

  if (!validarFecha(formulario.fecha)) {
    return 'Ingresa una fecha válida.';
  }

  if (formulario.fecha < fechaMinima) {
    return 'No puedes registrar citas en fechas anteriores.';
  }

  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(formulario.hora)) {
    return 'Ingresa una hora válida.';
  }

  return '';
}
