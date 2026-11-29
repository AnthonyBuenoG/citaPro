
import { useState, useEffect } from 'react';

import {
  obtenerCitas,
  EVENTO_CITAS_ACTUALIZADAS
} from '../services/almacenamiento';

function Historial() {

  const [citas, setCitas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('Todas');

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

  // Estadísticas
  const totalCitas = citas.length;

  const pendientes = citas.filter(
    (cita) => cita.estado === 'Pendiente'
  ).length;

  const confirmadas = citas.filter(
    (cita) => cita.estado === 'Confirmada'
  ).length;

  const canceladas = citas.filter(
    (cita) => cita.estado === 'Cancelada'
  ).length;

  // Normalizar texto para las búsquedas
  const normalizarTexto = (texto) => {
    return (texto || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  };

  // Filtrar citas
  const citasFiltradas = citas.filter((cita) => {

    const coincideNombre = normalizarTexto(cita.cliente)
      .includes(normalizarTexto(busqueda));

    const coincideEstado =
      filtroEstado === 'Todas' ||
      cita.estado === filtroEstado;

    return coincideNombre && coincideEstado;

  });

  const obtenerColor = (estado) => {
    switch (estado) {
      case 'Pendiente':
        return 'estado-pendiente';

      case 'Confirmada':
        return 'estado-confirmada';

      case 'Cancelada':
        return 'estado-cancelada';

      default:
        return '';
    }
  };

  return (
    <div className="pagina-historial">

      <div className="bienvenida">
        <div>
          <h1>Historial de citas</h1>
          <p>Consulta los registros administrativos de CitaPro.</p>
        </div>
      </div>

    
{/* ESTADÍSTICAS */}

<div className="estadisticas-historial">

  <div className="tarjeta-historial tarjeta-total">
    <span>Total de citas</span>
    <h2>{totalCitas}</h2>
  </div>

  <div className="tarjeta-historial tarjeta-pendiente">
    <span>Pendientes</span>
    <h2>{pendientes}</h2>
  </div>

  <div className="tarjeta-historial tarjeta-confirmada">
    <span>Confirmadas</span>
    <h2>{confirmadas}</h2>
  </div>

  <div className="tarjeta-historial tarjeta-cancelada">
    <span>Canceladas</span>
    <h2>{canceladas}</h2>
  </div>

</div>


      {/* BUSCADOR */}

      <div className="buscador-citas">

        <div className="buscador-input-contenedor">

          <span className="icono-busqueda">⌕</span>

          <input
            type="text"
            placeholder="Buscar por nombre del cliente..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          {busqueda && (
            <button
              className="limpiar-busqueda"
              onClick={() => setBusqueda('')}
            >
              ×
            </button>
          )}

        </div>

        <span className="resultado-busqueda">
          {citasFiltradas.length} resultado(s)
        </span>

      </div>

      {/* FILTROS */}

      <div className="filtros-citas">

        {['Todas', 'Pendiente', 'Confirmada', 'Cancelada'].map((estado) => (

          <button
            key={estado}
            className={`boton-filtro ${
              filtroEstado === estado ? 'filtro-activo' : ''
            }`}
            onClick={() => setFiltroEstado(estado)}
          >
            {estado}
          </button>

        ))}

      </div>

      {/* TABLA */}

      <div className="tabla-contenedor">

        <table className="tabla-citas">

          <thead>
            <tr>
              <th>Cliente</th>
              <th>Servicio</th>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>

            {citasFiltradas.length > 0 ? (

              citasFiltradas.map((cita) => (

                <tr key={cita.id}>

                  <td className="nombre-cliente">
                    {cita.cliente}
                  </td>

                  <td>{cita.servicio}</td>

                  <td>{cita.fecha}</td>

                  <td>{cita.hora}</td>

                  <td>
                    <span className={`estado-cita ${obtenerColor(cita.estado)}`}>
                      {cita.estado}
                    </span>
                  </td>

                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="5" className="sin-resultados">
                  No se encontraron citas.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Historial;
