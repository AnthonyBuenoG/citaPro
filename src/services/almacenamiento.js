
const CLAVE_CITAS = 'citapro_citas';
const CLAVE_HISTORIAL = 'citapro_historial';

export const EVENTO_CITAS_ACTUALIZADAS = 'citapro_citas_actualizadas';

// Obtener las citas guardadas
export function obtenerCitas() {
  try {
    const datos = localStorage.getItem(CLAVE_CITAS);

    return datos ? JSON.parse(datos) : [];
  } catch (error) {
    console.error('Error al obtener las citas:', error);
    return [];
  }
}

// Guardar las citas y avisar a las demás secciones
export function guardarCitas(citas) {
  try {
    localStorage.setItem(CLAVE_CITAS, JSON.stringify(citas));

    window.dispatchEvent(
      new Event(EVENTO_CITAS_ACTUALIZADAS)
    );

    return true;
  } catch (error) {
    console.error('Error al guardar las citas:', error);
    return false;
  }
}

// Obtener los movimientos del historial
export function obtenerHistorial() {
  try {
    const datos = localStorage.getItem(CLAVE_HISTORIAL);

    return datos ? JSON.parse(datos) : [];
  } catch (error) {
    console.error('Error al obtener el historial:', error);
    return [];
  }
}

// Guardar los movimientos del historial
export function guardarHistorial(historial) {
  try {
    localStorage.setItem(
      CLAVE_HISTORIAL,
      JSON.stringify(historial)
    );

    return true;
  } catch (error) {
    console.error('Error al guardar el historial:', error);
    return false;
  }
}

// Registrar un movimiento
export function registrarMovimiento(movimiento) {
  const historial = obtenerHistorial();

  const nuevoMovimiento = {
    id: crypto.randomUUID(),
    ...movimiento,
    fechaRegistro: new Date().toISOString()
  };

  historial.push(nuevoMovimiento);

  return guardarHistorial(historial);
}