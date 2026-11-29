
import { useState } from 'react';

import {
  serviciosPermitidos,
  obtenerFechaActual,
  validarCita
} from '../services/validacionCita.js';

function FormularioCita({
  onGuardar,
  onCancelar,
  citaEditar
}) {

  const [formulario, setFormulario] = useState({
    cliente: citaEditar?.cliente || '',
    servicio: citaEditar?.servicio || '',
    fecha: citaEditar?.fecha || '',
    hora: citaEditar?.hora || ''
  });

  const [error, setError] = useState('');


  const fechaMinima = obtenerFechaActual();

  // Manejar cambios en los campos
  const manejarCambio = (e) => {
    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value
    });

    setError('');
  };

  
  // Validar formulario
const manejarEnvio = (e) => {
  e.preventDefault();

  const mensajeError = validarCita(formulario, fechaMinima);

  if (mensajeError) {
    setError(mensajeError);
    return;
  }

  const cliente = formulario.cliente.trim();

  onGuardar({
    ...formulario,
    cliente
  });
};

  return (
    <div className="formulario-contenedor">

      <div className="formulario-encabezado">
        <div>
          <h2>
            {citaEditar ? 'Editar cita' : 'Registrar nueva cita'}
          </h2>

          <p>Completa los datos para agendar una cita.</p>
        </div>

        <button
          type="button"
          className="boton-cerrar"
          onClick={onCancelar}
          aria-label="Cerrar formulario"
        >
          ✕
        </button>
      </div>

      <form onSubmit={manejarEnvio} noValidate>

        <div className="campo-formulario">
          <label>Nombre del cliente</label>

          <input
            type="text"
            name="cliente"
            placeholder="Ej. Laura Méndez"
            value={formulario.cliente}
            onChange={manejarCambio}
            maxLength={80}
            autoComplete="name"
          />
        </div>

        <div className="campo-formulario">
          <label>Tipo de servicio</label>

          <select
            name="servicio"
            value={formulario.servicio}
            onChange={manejarCambio}
          >
            <option value="">Selecciona un servicio</option>

            {serviciosPermitidos.map((servicio) => (
              <option key={servicio} value={servicio}>
                {servicio}
              </option>
            ))}

          </select>
        </div>

        <div className="formulario-fila">

          <div className="campo-formulario">
            <label>Fecha</label>

            <input
              type="date"
              name="fecha"
              min={fechaMinima}
              value={formulario.fecha}
              onChange={manejarCambio}
            />
          </div>

          <div className="campo-formulario">
            <label>Hora</label>

            <input
              type="time"
              name="hora"
              value={formulario.hora}
              onChange={manejarCambio}
            />
          </div>

        </div>

        {error && (
          <p className="mensaje-error" role="alert">
            {error}
          </p>
        )}

        <div className="formulario-acciones">

          <button
            type="button"
            className="boton-secundario"
            onClick={onCancelar}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="boton-principal"
          >
            {citaEditar ? 'Guardar cambios' : 'Guardar cita'}
          </button>

        </div>

      </form>
    </div>
  );
}

export default FormularioCita;
