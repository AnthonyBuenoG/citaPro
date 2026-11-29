
# CitaPro v1.0

## Descripción
Paquete independiente de la función de validación de citas del proyecto CitaPro.

Esta versión incluye:
- Validación de nombre del cliente.
- Validación de servicios permitidos.
- Validación de fechas y horarios.
- Tres pruebas automatizadas.
- Monitoreo de diez casos controlados.
- Generación de registros y resultados CSV.

## Requisitos
- Node.js 26 o compatible con las funciones utilizadas.
- npm.

## Instalación
No se requieren dependencias externas.

## Ejecutar las pruebas
Desde esta carpeta ejecutar:

npm test

## Ejecutar el monitoreo
Después de las pruebas ejecutar:

npm run monitor

## Archivos generados
- resultados.csv: resultados de los diez casos y duración.
- ejecuciones.log: registros de inicio y fin de cada caso.

## Métricas
El monitoreo calcula el porcentaje de casos correctos y el tiempo promedio de ejecución.

Los tiempos corresponden únicamente a la ejecución de la función de validación.

## Versión
v1.0

Proyecto: CitaPro
Repositorio: https://github.com/AnthonyBuenoG/citaPro.git
