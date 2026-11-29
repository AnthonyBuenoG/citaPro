import { useState, useEffect } from 'react';

import Estadisticas from '../components/Estadisticas';
import FormularioCita from '../components/FormularioCita';
import ListaCitas from '../components/ListaCitas';

import {
  obtenerCitas,
  guardarCitas
} from '../services/almacenamiento';

function Inicio() {

  const [citas, setCitas] = useState([]);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [citaEditar, setCitaEditar] = useState(null);
  const [mensaje, setMensaje] = useState('');

useEffect(() => {
  const citasGuardadas = obtenerCitas();

  console.log('Citas recuperadas:', citasGuardadas);

  setCitas(citasGuardadas);
}, []);

  // Guardar o actualizar una cita
  const registrarCita = (datosCita) => {

    const horarioOcupado = citas.some((cita) =>
      cita.id !== datosCita.id &&
      cita.fecha === datosCita.fecha &&
      cita.hora === datosCita.hora &&
      cita.estado !== 'Cancelada'
    );

    if (horarioOcupado) {
      setMensaje('Este horario ya está ocupado.');
      return;
    }

    let nuevasCitas;

    if (citaEditar) {
      nuevasCitas = citas.map((cita) =>
        cita.id === citaEditar.id
          ? { ...cita, ...datosCita }
          : cita
      );
    } else {
      nuevasCitas = [
        ...citas,
        {
          ...datosCita,
          id: Date.now(),
          estado: 'Pendiente'
        }
      ];
    }

    if (!guardarCitas(nuevasCitas)) {
      setMensaje('No se pudieron guardar los cambios.');
      return;
    }

    setCitas(nuevasCitas);
    setMostrarFormulario(false);
    setCitaEditar(null);
    setMensaje(
      citaEditar
        ? '¡Cita actualizada correctamente!'
        : '¡Cita registrada correctamente!'
    );
  };

  // Cambiar estado de una cita
  const cambiarEstado = (id, nuevoEstado) => {

    const nuevasCitas = citas.map((cita) =>
      cita.id === id
        ? { ...cita, estado: nuevoEstado }
        : cita
    );

    if (!guardarCitas(nuevasCitas)) {
      setMensaje('No se pudo actualizar el estado.');
      return;
    }

    setCitas(nuevasCitas);
    setMensaje(`Cita ${nuevoEstado.toLowerCase()} correctamente.`);
  };

  // Abrir formulario para editar
  const editarCita = (cita) => {
    setCitaEditar(cita);
    setMensaje('');
    setMostrarFormulario(true);
  };

  // Abrir formulario para nueva cita
  const nuevaCita = () => {
    setCitaEditar(null);
    setMensaje('');
    setMostrarFormulario(true);
  };

  return (
    <div className="inicio">

      <div className="bienvenida">

        <div>
          <h1>Bienvenido a CitaPro</h1>

          <p>
            Administra tus citas y mantén todo organizado
            desde un solo lugar.
          </p>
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

      <h2 className="titulo-seccion">
        Resumen general
      </h2>

      <Estadisticas citas={citas} />

      <ListaCitas
        citas={citas}
        onCambiarEstado={cambiarEstado}
        onEditar={editarCita}
      />

    </div>
  );
}

export default Inicio;