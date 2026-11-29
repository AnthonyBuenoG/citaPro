
import { useState, useEffect } from 'react';

import { obtenerCitas } from '../services/almacenamiento';

function Calendario() {

  const [citas, setCitas] = useState([]);
  const [fechaActual, setFechaActual] = useState(new Date());
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);

  useEffect(() => {
    setCitas(obtenerCitas());
  }, []);

  const año = fechaActual.getFullYear();
  const mes = fechaActual.getMonth();

  const primerDia = new Date(año, mes, 1).getDay();
  const diasDelMes = new Date(año, mes + 1, 0).getDate();
  const espaciosIniciales = (primerDia + 6) % 7;

  const cambiarMes = (cantidad) => {
    setFechaActual(new Date(año, mes + cantidad, 1));
    setDiaSeleccionado(null);
  };

  const obtenerCitasDia = (dia) => {
    const fecha = [
      año,
      String(mes + 1).padStart(2, '0'),
      String(dia).padStart(2, '0')
    ].join('-');

    return citas.filter(cita => cita.fecha === fecha);
  };

  const nombreMes = fechaActual.toLocaleDateString('es-MX', {
    month: 'long',
    year: 'numeric'
  });

  const nombreDiaSeleccionado = diaSeleccionado
    ? new Date(año, mes, diaSeleccionado).toLocaleDateString('es-MX', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      })
    : null;

  const citasSeleccionadas = diaSeleccionado
    ? obtenerCitasDia(diaSeleccionado)
    : [];

  const hoy = new Date();

  return (
    <div className="pagina-calendario">

      <div className="bienvenida">
        <div>
          <h1>Calendario de citas</h1>
          <p>Organiza y consulta las citas programadas.</p>
        </div>
      </div>

      <div className="calendario-layout">

        {/* CALENDARIO MENSUAL */}

        <section className="calendario-card">

          <div className="encabezado-calendario">

            <div>
              <span className="etiqueta-calendario">AGENDA</span>
              <h2>{nombreMes}</h2>
            </div>

            <div className="navegacion-mes">
              <button
                onClick={() => cambiarMes(-1)}
                aria-label="Mes anterior"
              >
                ‹
              </button>

              <button
                onClick={() => cambiarMes(1)}
                aria-label="Mes siguiente"
              >
                ›
              </button>
            </div>

          </div>

          <div className="dias-semana">
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(dia => (
              <div key={dia}>{dia}</div>
            ))}
          </div>

          <div className="dias-calendario">

            {Array.from({ length: espaciosIniciales }).map((_, i) => (
              <div key={`vacio-${i}`} className="dia-vacio" />
            ))}

            {Array.from({ length: diasDelMes }, (_, i) => i + 1).map(dia => {

              const citasDia = obtenerCitasDia(dia);

              const esHoy =
                hoy.getDate() === dia &&
                hoy.getMonth() === mes &&
                hoy.getFullYear() === año;

              return (
                <button
                  key={dia}
                  className={`dia-calendario
                    ${diaSeleccionado === dia ? 'dia-seleccionado' : ''}
                    ${esHoy ? 'dia-hoy' : ''}
                  `}
                  onClick={() => setDiaSeleccionado(dia)}
                >

                  <span className="numero-dia">{dia}</span>

                  {citasDia.length > 0 && (
                    <div className="indicadores-citas">
                      {citasDia.map(cita => (
                        <span
                          key={cita.id}
                          className={`indicador indicador-${(cita.estado || 'pendiente').toLowerCase()}`}
                        />
                      ))}
                    </div>
                  )}

                  {citasDia.length > 0 && (
                    <span className="cantidad-citas">
                      {citasDia.length}
                    </span>
                  )}

                </button>
              );
            })}

          </div>

          <div className="leyenda-calendario">
            <span><i className="punto-pendiente"></i> Pendiente</span>
            <span><i className="punto-confirmada"></i> Confirmada</span>
            <span><i className="punto-cancelada"></i> Cancelada</span>
          </div>

        </section>

        {/* PANEL DE DETALLES */}

        <aside className="panel-calendario">

          <div className="panel-encabezado">
            <span className="etiqueta-calendario">DETALLES DEL DÍA</span>

            <h2>
              {nombreDiaSeleccionado || 'Selecciona un día'}
            </h2>

            <p>
              {diaSeleccionado
                ? `${citasSeleccionadas.length} cita(s) programada(s)`
                : 'Selecciona una fecha del calendario para consultar sus citas.'}
            </p>
          </div>

          <div className="lista-citas-calendario">

            {!diaSeleccionado ? (

              <div className="calendario-vacio">
                <span>📅</span>
                <p>Elige un día para ver los detalles de sus citas.</p>
              </div>

            ) : citasSeleccionadas.length === 0 ? (

              <div className="calendario-vacio">
                <span>🗓️</span>
                <h3>Día disponible</h3>
                <p>No hay citas programadas para esta fecha.</p>
              </div>

            ) : (

              citasSeleccionadas.map(cita => (

                <div className="cita-calendario" key={cita.id}>

                  <div className="cita-hora">
                    {cita.hora}
                  </div>

                  <div className="cita-info">
                    <strong>{cita.cliente}</strong>
                    <p>{cita.servicio}</p>

                    <span className={`estado-cita estado-${(cita.estado || 'pendiente').toLowerCase()}`}>
                      {cita.estado}
                    </span>
                  </div>

                </div>

              ))

            )}

          </div>

        </aside>

      </div>

    </div>
  );
}

export default Calendario;
