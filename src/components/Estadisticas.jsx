
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList
} from 'recharts';

function Estadisticas({ citas = [] }) {

  const total = citas.length;

  const pendientes = citas.filter(c => c.estado === 'Pendiente').length;
  const confirmadas = citas.filter(c => c.estado === 'Confirmada').length;
  const canceladas = citas.filter(c => c.estado === 'Cancelada').length;

  const porcentaje = (cantidad) =>
    total === 0 ? 0 : (cantidad / total) * 100;

  const estadisticas = [
    {
      titulo: 'Total de citas',
      cantidad: total,
      descripcion: 'Citas registradas',
      icono: '📅',
      color: 'azul'
    },
    {
      titulo: 'Pendientes',
      cantidad: pendientes,
      descripcion: 'Esperando atención',
      icono: '⏳',
      color: 'amarillo'
    },
    {
      titulo: 'Confirmadas',
      cantidad: confirmadas,
      descripcion: 'Citas confirmadas',
      icono: '✓',
      color: 'verde'
    },
    {
      titulo: 'Canceladas',
      cantidad: canceladas,
      descripcion: 'Citas canceladas',
      icono: '✕',
      color: 'rojo'
    }
  ];

  const datosGrafica = [
    { estado: 'Pendientes', cantidad: pendientes, color: '#f59e0b' },
    { estado: 'Confirmadas', cantidad: confirmadas, color: '#16a34a' },
    { estado: 'Canceladas', cantidad: canceladas, color: '#ef4444' }
  ];

  return (
    <section className="panel-estadisticas">

      {/* TARJETAS */}
      <div className="estadisticas">

        {estadisticas.map((item) => (
          <div className="tarjeta-estadistica" key={item.titulo}>

            <div className={`estadistica-icono ${item.color}`}>
              {item.icono}
            </div>

            <div>
              <p className="estadistica-titulo">{item.titulo}</p>
              <h2>{item.cantidad}</h2>
              <span>{item.descripcion}</span>
            </div>

          </div>
        ))}

      </div>

      {/* ANALITICA */}
      <div className="analitica-grid">

        <div className="panel-analitica">

          <div className="titulo-analitica">
            <div>
              <h3>Estado de las citas</h3>
              <p>Comparación de citas por estado</p>
            </div>

            <span className="etiqueta-analitica">
              General
            </span>
          </div>

          <div className="grafica-contenedor">

            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={datosGrafica}
                layout="vertical"
                margin={{ top: 10, right: 35, left: 10, bottom: 10 }}
                barCategoryGap="35%"
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#e2e8f0"
                />

                <XAxis
                  type="number"
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  domain={[0, 'auto']}
                />

                <YAxis
                  type="category"
                  dataKey="estado"
                  axisLine={false}
                  tickLine={false}
                  width={95}
                  tick={{ fill: '#475569', fontSize: 12 }}
                />

                <Tooltip
                  cursor={{ fill: '#f8fafc' }}
                  formatter={(value) => [`${value} citas`, 'Cantidad']}
                />

                <Bar
                  dataKey="cantidad"
                  radius={[0, 7, 7, 0]}
                  barSize={27}
                >
                  {datosGrafica.map((item) => (
                    <Cell
                      key={item.estado}
                      fill={item.color}
                    />
                  ))}

                  <LabelList
                    dataKey="cantidad"
                    position="right"
                    fill="#334155"
                    fontSize={12}
                  />

                </Bar>

              </BarChart>
            </ResponsiveContainer>

          </div>

        </div>

        {/* RESUMEN */}
        <div className="panel-analitica panel-resumen">

          <div className="titulo-analitica">
            <div>
              <h3>Resumen general</h3>
              <p>Actividad de CitaPro</p>
            </div>
          </div>

          <div className="resumen-total">
            <span>Total de citas</span>
            <strong>{total}</strong>
            <small>Registros en el sistema</small>
          </div>

          <div className="resumen-dato">
            <div>
              <span>Citas activas</span>
              <strong>{pendientes + confirmadas}</strong>
            </div>
            <span className="resumen-icono azul">●</span>
          </div>

          <div className="resumen-dato">
            <div>
              <span>Tasa de confirmación</span>
              <strong>{porcentaje(confirmadas).toFixed(1)}%</strong>
            </div>
            <span className="resumen-icono verde">●</span>
          </div>

          <div className="resumen-dato">
            <div>
              <span>Tasa de cancelación</span>
              <strong>{porcentaje(canceladas).toFixed(1)}%</strong>
            </div>
            <span className="resumen-icono rojo">●</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Estadisticas;
