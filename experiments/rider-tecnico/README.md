# Rider visual — editor de escenario

[Volver al laboratorio](../../README.md) · [Incidencia #12](https://github.com/fran1599/laboratorio-client-side-processing/issues/12)

## Índice
- [Propósito](#propósito)
- [Uso](#uso)
- [Guía y modo práctica](#guía-y-modo-práctica)
- [Arquitectura, datos y dependencias](#arquitectura-datos-y-dependencias)
- [Evidencia y límites](#evidencia-y-límites)

[Demo en el catálogo](https://fran1599.github.io/laboratorio-client-side-processing/site/experimentos/rider-tecnico/)

## Propósito
Permitir que agrupaciones no convencionales, con 15–50 integrantes o más, describan su planta y requerimientos técnicos sin software especializado. Los datos predeterminados del evento, informados por la organización, son **10 años de la RAAC**, 16/12/2026, Teatro Comedia (Córdoba), escenario de 12 m de ancho × 10 m de profundidad. Son editables y no constituyen una certificación de aforo ni de seguridad.

## Uso
Abrir index.html en un navegador compatible o servir la carpeta por HTTP estático. Completar identificación, medidas, participantes, instrumentos y equipos; arrastrar o usar ubicación numérica/tocar para mover. Los canales se consolidan desde el plano y entradas adicionales. Guardar JSON para intercambio y usar imprimir/guardar como PDF para producción. El PDF no reemplaza el archivo JSON editable.

## Guía y modo práctica

- **Guía de uso paso a paso**: ocho pasos que resaltan y desplazan la vista a los controles relevantes, desde los datos generales hasta la exportación. Una capa visual atenúa el resto de la pantalla con una opacidad del 32 % y conserva el área destacada sin oscurecer. La tarjeta se posiciona cerca del área (a un lado, arriba o abajo según el espacio), se recalcula al desplazar o redimensionar la ventana y permite seguir interactuando con el editor. Si el área sale de la vista, aparece un botón para regresar. En pantallas pequeñas o con áreas muy extensas, la tarjeta puede solaparse parcialmente: el algoritmo minimiza ese solapamiento.
- **Practicar con un ejemplo**: ejemplo ficticio de 15 intérpretes de percusión reciclada, tres micrófonos compartidos y dos retornos. Se puede modificar sin sustituir el borrador real ni escribir en su almacenamiento local. Al pulsar Volver a mi rider se recupera el estado anterior; recargar descarta la práctica. Los archivos de práctica se identifican como ejemplo.
- **Aplicar datos del evento RAAC**: actualiza nombre del evento, lugar, fecha y medidas sobre un borrador previo tras confirmación, sin eliminar integrantes, equipos ni requerimientos. Las posiciones relativas se conservan y las distancias cambian según la nueva escala. Nuevo rider carga automáticamente el preset. No se modifican silenciosamente los borradores antiguos ni los archivos importados.

## Arquitectura, datos y dependencias
HTML/CSS/JavaScript nativos; sin librerías externas ni backend. Pointer Events, localStorage (cuando disponible), Blob/URL, File API y diálogo de impresión. La demo es copia idéntica del fuente. Sin peticiones de red explícitas ni envío de contenido. El hospedaje de Pages distribuye archivos estáticos. No incluir riders reales, contactos ni nombres en Git. La persistencia depende del navegador/origen y no se garantiza entre dispositivos; descargar JSON. La aplicación no solicita permisos adicionales.

## Evidencia y límites
- Sintaxis JS: node --check correcto.
- Chromium automatizado: se cargó HTML en el documento de prueba (sin navegación, bloqueada por el entorno); se verificaron 50 personas, micrófono adicional, arrastre con mouse, canales, descarga/reimportación JSON, reset, generación de vista PDF e impresión programática, ancho de viewport 390 px sin desbordamiento global. Sin errores JS ni solicitudes de red observadas durante esa ejecución.
- Actualización de guía y preset: compilación de sintaxis JavaScript con Function, unicidad de identificadores HTML, validación de los datos predeterminados y ejemplo (20 elementos), validación JSON ida y vuelta; prueba de lógica con DOM y almacenamiento simulados: ocho pasos, navegación atrás/adelante, cierre, aislamiento de guardado y restauración del borrador, aplicación del preset preservando el grupo. No se volvió a ejecutar una prueba visual real de esta actualización.
- Mejora del foco visual: verificación de sintaxis JavaScript y pruebas de geometría con rectángulos sintéticos (ubicación lateral en escritorio, arriba/abajo en móvil, área mayor que la pantalla, área fuera de vista y viewport desplazado). Pendiente verificar visualmente el sombreado, el posicionamiento y las interacciones en navegadores reales; no se modificó el modelo de datos.
- Pendiente: probar en Android/iOS reales, arrastre táctil, almacenamiento persistente entre recargas en un origen HTTP real, guardado de PDF desde móviles, publicación y acceso bajo subruta Pages, revisión humana de legibilidad y usabilidad.
- Los símbolos indican posiciones y pueden solaparse; no representan dimensiones físicas ni certifican aforo, circulación o seguridad. El equipo técnico debe validar todo requerimiento.
- Estado: in-progress; prototipo experimental, no equivale a validación en dispositivos reales.
