
import { useState, useEffect } from 'react';

import FormularioCita from '../components/FormularioCita';
import ListaCitas from '../components/ListaCitas';

import {
  obtenerCitas,
  guardarCitas,
  registrarMovimiento,
  EVENTO_CITAS_ACTUALIZADAS
} from '../services/almacenamiento';

function Citas() {

  const [citas, setCitas] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [citaEditar, setCitaEditar] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [busqueda, setBusqueda] = useState('');

  // Cargar citas y escuchar actualizaciones
  useEffect(() => {

    const actualizarCitas = () => {
      setCitas(obtenerCitas());
    };

    actualizarCitas();

    window.addEventListener(
      EVENTO_CITAS_ACTUALIZADAS,
      actualizarCitas
    );

    return () => {
      window.removeEventListener(
        EVENTO_CITAS_ACTUALIZADAS,
        actualizarCitas
      );
    };

  }, []);

  // Buscar citas por nombre del cliente
  const citasFiltradas = citas.filter((cita) =>
    (cita.cliente || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .includes(
        busqueda
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase()
          .trim()
      )
  );

  // Registrar o editar una cita
  const registrarCita = (datosCita) => {

    // Validar horarios duplicados
    const horarioOcupado = citas.some((cita) =>
      cita.id !== (citaEditar?.id ?? datosCita.id) &&
      cita.fecha === datosCita.fecha &&
      cita.hora === datosCita.hora &&
      cita.estado !== 'Cancelada'
    );

    if (horarioOcupado) {
      setMensaje('Este horario ya está ocupado.');
      return;
    }

    let nuevasCitas;
    let movimiento;

    if (citaEditar) {

      const citaAnterior = citas.find(
        (cita) => cita.id === citaEditar.id
      );

      nuevasCitas = citas.map((cita) =>
        cita.id === citaEditar.id
          ? { ...cita, ...datosCita }
          : cita
      );

      movimiento = {
        citaId: citaEditar.id,
        cliente: datosCita.cliente,
        estadoAnterior: citaAnterior?.estado,
        estadoNuevo: citaAnterior?.estado,
        tipoMovimiento: 'Cita reprogramada o editada',
        fechaAnterior: citaAnterior?.fecha,
        horaAnterior: citaAnterior?.hora,
        fechaNueva: datosCita.fecha,
        horaNueva: datosCita.hora
      };

    } else {

      const nuevaCita = {
        ...datosCita,
        id: Date.now(),
        estado: 'Pendiente'
      };

      nuevasCitas = [...citas, nuevaCita];

      movimiento = {
        citaId: nuevaCita.id,
        cliente: nuevaCita.cliente,
        estadoAnterior: null,
        estadoNuevo: 'Pendiente',
        tipoMovimiento: 'Cita registrada',
        fechaNueva: nuevaCita.fecha,
        horaNueva: nuevaCita.hora
      };
    }

    // Guardar las citas
    if (!guardarCitas(nuevasCitas)) {
      setMensaje('No se pudieron guardar los cambios.');
      return;
    }

    // Registrar movimiento administrativo
    const movimientoGuardado = registrarMovimiento(movimiento);

    setCitas(nuevasCitas);
    setMostrarFormulario(false);
    setCitaEditar(null);

    if (!movimientoGuardado) {
      setMensaje(
        'La cita se guardó, pero no se pudo registrar su movimiento.'
      );
      return;
    }

    setMensaje(
      citaEditar
        ? '¡Cita actualizada correctamente!'
        : '¡Cita registrada correctamente!'
    );
  };

  // Cambiar estado de una cita
  const cambiarEstado = (id, nuevoEstado) => {

    const citaAnterior = citas.find(
      (cita) => cita.id === id
    );

    if (!citaAnterior) {
      setMensaje('No se encontró la cita.');
      return;
    }

    if (citaAnterior.estado === nuevoEstado) {
      return;
    }

    const nuevasCitas = citas.map((cita) =>
      cita.id === id
        ? { ...cita, estado: nuevoEstado }
        : cita
    );

    if (!guardarCitas(nuevasCitas)) {
      setMensaje('No se pudo actualizar el estado.');
      return;
    }

    const movimientoGuardado = registrarMovimiento({
      citaId: id,
      cliente: citaAnterior.cliente,
      estadoAnterior: citaAnterior.estado,
      estadoNuevo: nuevoEstado,
      tipoMovimiento: 'Cambio de estado'
    });

    setCitas(nuevasCitas);

    if (!movimientoGuardado) {
      setMensaje(
        'El estado se actualizó, pero no se pudo guardar el movimiento.'
      );
      return;
    }

    setMensaje(
      `Cita ${nuevoEstado.toLowerCase()} correctamente.`
    );
  };

  // Abrir formulario de edición
  const editarCita = (cita) => {
    setCitaEditar(cita);
    setMensaje('');
    setMostrarFormulario(true);
  };

  // Abrir formulario de nueva cita
  const nuevaCita = () => {
    setCitaEditar(null);
    setMensaje('');
    setMostrarFormulario(true);
  };

  return (
    <div className="pagina-citas">

      <div className="bienvenida">
        <div>
          <h1>Administración de citas</h1>
          <p>Consulta y administra las citas registradas.</p>
        </div>

        <button
          className="boton-principal"
          onClick={nuevaCita}
        >
          + Nueva cita
        </button>
      </div>

      {mensaje && (
        <p className="mensaje-sistema">{mensaje}</p>
      )}

      {mostrarFormulario && (
        <FormularioCita
          key={citaEditar?.id ?? 'nueva'}
          citaEditar={citaEditar}
          onGuardar={registrarCita}
          onCancelar={() => {
            setMostrarFormulario(false);
            setCitaEditar(null);
            setMensaje('');
          }}
        />
      )}

      {/* BUSCADOR DE CITAS */}

      <div className="buscador-citas">

        <div className="buscador-input-contenedor">
          <span className="icono-busqueda">⌕</span>

          <input
            type="text"
            placeholder="Buscar cita por nombre del cliente..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {busqueda && (
            <button
              className="limpiar-busqueda"
              onClick={() => setBusqueda('')}
              aria-label="Limpiar búsqueda"
            >
              ×
            </button>
          )}
        </div>

        <span className="resultado-busqueda">
          {busqueda
            ? `${citasFiltradas.length} resultado(s)`
            : `${citas.length} cita(s) registradas`}
        </span>

      </div>

      <ListaCitas
        citas={citasFiltradas}
        onCambiarEstado={cambiarEstado}
        onEditar={editarCita}
      />

    </div>
  );
}

export default Citas;
