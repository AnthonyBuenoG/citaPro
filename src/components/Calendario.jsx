
import { useState } from 'react';

function Calendario({ citas = [] }) {

  const [fechaActual, setFechaActual] = useState(new Date());
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);

  const año = fechaActual.getFullYear();
  const mes = fechaActual.getMonth();

  const primerDia = new Date(año, mes, 1).getDay();
  const diasDelMes = new Date(año, mes + 1, 0).getDate();

  // Ajustar para que la semana comience en lunes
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

  const citasSeleccionadas = diaSeleccionado
    ? obtenerCitasDia(diaSeleccionado)
    : [];

  return (
    <section className="calendario">

      <div className="encabezado-calendario">
        <h2>Calendario de citas</h2>

        <div className="controles-calendario">
          <button onClick={() => cambiarMes(-1)}>
            ‹
          </button>

          <h3>{nombreMes}</h3>

          <button onClick={() => cambiarMes(1)}>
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

          return (
            <button
              key={dia}
              className={`dia-calendario ${
                diaSeleccionado === dia ? 'dia-seleccionado' : ''
              }`}
              onClick={() => setDiaSeleccionado(dia)}
            >
              <span>{dia}</span>

              {citasDia.length > 0 && (
                <div className="indicadores-citas">
                  {citasDia.map(cita => (
                    <span
                      key={cita.id}
                      className={`indicador ${
                        cita.estado.toLowerCase()
                      }`}
                    />
                  ))}
                </div>
              )}

            </button>
          );
        })}

      </div>

      {diaSeleccionado && (
        <div className="detalle-dia">

          <h3>
            Citas del {diaSeleccionado} de {nombreMes}
          </h3>

          {citasSeleccionadas.length === 0 ? (
            <p>No hay citas programadas para este día.</p>
          ) : (
            citasSeleccionadas.map(cita => (
              <div className="cita-calendario" key={cita.id}>
                <strong>{cita.hora} — {cita.cliente}</strong>
                <p>{cita.servicio}</p>
                <span>{cita.estado}</span>
              </div>
            ))
          )}

        </div>
      )}

    </section>
  );
}

export default Calendario;
