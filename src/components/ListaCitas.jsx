
import { useState } from 'react';

function ListaCitas({ citas, onCambiarEstado, onEditar }) {

  const [filtroEstado, setFiltroEstado] = useState('Todas');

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

  const citasFiltradas = filtroEstado === 'Todas'
    ? citas
    : citas.filter((cita) => cita.estado === filtroEstado);

  const cantidadEstado = (estado) => {
    if (estado === 'Todas') return citas.length;

    return citas.filter((cita) => cita.estado === estado).length;
  };

  const filtros = ['Todas', 'Pendiente', 'Confirmada', 'Cancelada'];

  return (
    <section className="seccion-citas">

      <div className="encabezado-citas">
        <div>
          <h2>Administración de citas</h2>
          <p>Consulta y administra las citas registradas.</p>
        </div>

        <span className="contador-citas">
          {citasFiltradas.length} citas
        </span>
      </div>

      {/* Filtros por estado */}
      <div className="filtros-citas">
        {filtros.map((filtro) => (
          <button
            key={filtro}
            className={`boton-filtro ${filtroEstado === filtro ? 'filtro-activo' : ''}`}
            onClick={() => setFiltroEstado(filtro)}
            aria-pressed={filtroEstado === filtro}
          >
            {filtro}
            <span>{cantidadEstado(filtro)}</span>
          </button>
        ))}
      </div>

      {citas.length === 0 ? (

        <div className="sin-citas">
          <span>📅</span>
          <h3>No hay citas registradas</h3>
          <p>Las nuevas citas aparecerán aquí.</p>
        </div>

      ) : citasFiltradas.length === 0 ? (

        <div className="sin-citas">
          <span>🔎</span>
          <h3>No hay citas en esta categoría</h3>
          <p>Prueba seleccionando otro filtro.</p>
        </div>

      ) : (

        <div className="tabla-contenedor">

          <table className="tabla-citas">

            <thead>
              <tr>
                <th>Cliente</th>
                <th>Servicio</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>

              {citasFiltradas.map((cita) => (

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

                  <td>
                    <div className="acciones-cita">

                      {cita.estado !== 'Cancelada' && (
                        <button
                          className="boton-editar"
                          onClick={() => onEditar(cita)}
                        >
                          Editar
                        </button>
                      )}

                      {cita.estado === 'Pendiente' && (
                        <button
                          className="boton-confirmar"
                          onClick={() => onCambiarEstado(cita.id, 'Confirmada')}
                        >
                          Confirmar
                        </button>
                      )}

                      {cita.estado !== 'Cancelada' && (
                        <button
                          className="boton-cancelar"
                          onClick={() => onCambiarEstado(cita.id, 'Cancelada')}
                        >
                          Cancelar
                        </button>
                      )}

                    </div>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

    </section>
  );
}

export default ListaCitas;
