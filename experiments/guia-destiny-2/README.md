# Guías interactivas de Destiny 2

> [← Índice de experimentos](../../README.md#índice-de-experimentos) · [Demo en GitHub Pages](https://fran1599.github.io/laboratorio-client-side-processing/site/experimentos/guia-destiny-2/) · [Seguimiento: issue #9](https://github.com/fran1599/laboratorio-client-side-processing/issues/9)

- **Slug:** `guia-destiny-2`
- **Estado:** `in-progress` (prototipo pendiente de prueba funcional real en Android y PC).
- **Pregunta:** ¿ayuda una guía paso a paso y con progreso local a resolver mazmorras desde una segunda pantalla?
- **Hipótesis:** las instrucciones breves, los criterios observables de éxito y los detalles opcionales reducen la necesidad de recorrer artículos largos durante el juego.

## Índice
- [Alcance](#alcance)
- [Tecnología](#tecnología)
- [Uso y ejecución](#uso-y-ejecución)
- [Fuentes y localización](#fuentes-y-localización)
- [Datos y conectividad](#datos-y-conectividad)
- [Validación](#validación)
- [Límites y próximos pasos](#límites-y-próximos-pasos)

## Alcance

Catálogo: [Guías de Destiny 2](https://fran1599.github.io/laboratorio-client-side-processing/site/experimentos/guia-destiny-2/guias/) → [Mazmorras](https://fran1599.github.io/laboratorio-client-side-processing/site/experimentos/guia-destiny-2/guias/mazmorras/) → Equilibrio o Huésped vespertino. La ruta histórica de Equilibrio y su clave de progreso no cambian. La vista se compactó y se incorporó Huésped vespertino (12 pasos, registro de Raneiks, progreso local independiente). La segunda guía tiene síntesis propia basada en Vaexil y referencias audiovisuales; no incluye identificadores de inventario ni imágenes de terceros. Es un segundo prototipo autocontenido, no todavía un motor común. Pendiente prueba funcional real en PC/Android y revisión de terminología y mecánicas.


Guía experimental de la mazmorra **Equilibrio** de Destiny 2 con 28 pasos distribuidos en seis secciones: preparación, Cosechadora, tránsito, Harrow, tránsito y Dredgen Sere. Incluye pasos opcionales de cofres, selector de encuentro, índice completo, vista rápida y detallada, comprobación de finalización, consejos, glosario bilingüe de trabajo, esquema conceptual y progreso guardado en el dispositivo mediante `localStorage`. Se puede compartir un enlace con `#paso=<id>` para abrir una instrucción determinada; **no** se comparte el progreso entre personas.

No integra la API de Bungie, no lee cuentas ni perfiles y no puede detectar automáticamente dónde está el jugador.

## Tecnología

Un único `index.html` autocontenido con HTML, CSS y JavaScript nativos. Sin backend, CDN, fuentes remotas, librerías ni proceso de compilación. La copia en `site/experimentos/guia-destiny-2/index.html` es idéntica a la del experimento. Diagramas conceptuales propios (texto y nodos), no mapas geométricos exactos.

## Uso y ejecución

Para probar en localhost desde la raíz del repositorio:

```bash
python -m http.server 8000
```

Abrir `http://localhost:8000/experiments/guia-destiny-2/`.

En la interfaz: seleccionar encuentro, avanzar y retroceder, cambiar vista, marcar pasos completados y copiar enlace a un paso. En PC se admiten las flechas izquierda/derecha cuando el foco no está en un control.

## Fuentes y localización

Referencias **consultadas** para la síntesis original de las mecánicas:
- [Vaexil — Equilibrium](https://destiny2.vaexil.tv/guides/dungeons/equilibrium).
- [ThePsychDr — Equilibrium](https://thepsychdr.com/destiny/dungeons/equilibrium).
- [Shacknews — Equilibrium](https://www.shacknews.com/article/147168/how-to-complete-the-equilibrium-dungeon-in-destiny-2).

**No** se publicó una traducción íntegra de las guías ni se copiaron sus imágenes/diagramas. No hay autorización verificada para republicar obras ajenas. Los nombres españoles de enemigos, efectos y objetos se consideran provisionales salvo validación específica dentro del juego o con manifestaciones localizadas de Bungie. Se conserva una referencia inglesa para consulta. Las dinámicas del juego pueden cambiar.

## Referencias visuales y mapas (revisión 0.2)

- El **paso 11**, correspondiente a la bahía de carga y sus tres fusibles, incluye un **esquema SVG original** de orientación. Indica un fusible entre las puertas inclinadas centrales y otros dos a ambos lados del pasillo del fondo. No es una captura del videojuego ni un plano a escala.
- Se añadieron fichas de identificación contextual para rejillas, puertas, paneles, trampillas, consolas, plataformas, orbes y bobinas de arco a partir del paso 9 y a lo largo de los encuentros de Harrow y Sere.
- Las fichas contienen pistas breves de identificación y enlaces a las **capturas reales en su artículo original**: [Shacknews](https://www.shacknews.com/article/147168/how-to-complete-the-equilibrium-dungeon-in-destiny-2). En algunos casos se remite a [Vaexil](https://destiny2.vaexil.tv/guides/dungeons/equilibrium), que es principalmente textual.
- El acceso «Ver mapas esquemáticos» remite a [ThePsychDr](https://thepsychdr.com/destiny/dungeons/equilibrium), cuya página ofrece esquemas generales y de encuentros. Son diagramas conceptuales y no mapas tridimensionales ni ubicaciones exactas.
- No se descargan, incrustan ni redistribuyen imágenes de terceros. Los enlaces externos se abren a pedido del usuario en otra pestaña.
- **Limitación:** el enlace lleva a la página de referencia, donde se debe localizar la sección indicada; todavía no hay enlaces a cada imagen individual ni recursos cartográficos georreferenciados.
- Se conserva la misma clave de `localStorage` (`equilibrio-guia-v01`) y los mismos identificadores de paso para no perder el avance del prototipo anterior.

## Datos y conectividad

La lógica de la guía se ejecuta en el navegador. `localStorage` guarda únicamente el paso activo, el estado de casillas y el modo de lectura. No hay solicitudes programadas a APIs de terceros ni analítica de uso. Cargar el sitio desde GitHub Pages requiere red y genera solicitudes normales al host. Abrir enlaces de fuentes externas sí contacta esos sitios. El modo sin conexión **no está validado**. Las imágenes de terceros no se cargan automáticamente.

Los datos guardados en un navegador no se sincronizan con otro dispositivo y pueden desaparecer al borrar almacenamiento.

## Validación

- Comprobación estática del archivo fuente y su copia publicada, datos JSON, identificadores y sintaxis JavaScript mediante `node experiments/guia-destiny-2/validate.mjs`.
- El chequeo anterior **no implica** prueba funcional en un navegador real.
- Pendiente: Android físico, PC con Chrome/Firefox, accesibilidad táctil, recarga y persistencia, contraste de términos localizados y observación directa dentro de la mazmorra.
- No se han inspeccionado empíricamente las solicitudes de red del navegador.

## Límites y próximos pasos

1. Probar la navegación durante Equilibrio con dos jugadores y registrar fricciones.
2. Revisar nombres de Destiny 2 en español contra el cliente y el Destiny Manifest.
3. Añadir imágenes con licencia o permiso, y esquemas espaciales originales precisos.
4. Separar el motor y los datos estructurados al convertirlo en proyecto independiente.
5. Explorar API de Bungie como módulo opcional; evitar secretos en GitHub Pages.

**Licencia:** no se declara licencia de reutilización general para este experimento. Antes de promoverlo a repositorio propio, decidir licencia del código y condiciones del contenido.

## Huésped vespertino — revisión del 5 de diciembre de 2026

Conserva 12 etapas y la clave `hv-guide-v1`; incorpora 71 acciones marcables, contexto, roles sugeridos para dos jugadores, señales observables, diagnóstico y enlaces por etapa. Vista detallada por defecto; vista rápida opcional. Listas de tres ramas y cinco depósitos, más registro de Raneiks. Fuentes contrastadas: [Shacknews](https://www.shacknews.com/article/141768/destiny-2-vespers-host-guide), [GamesRadar+](https://www.gamesradar.com/games/destiny/destiny-2-vespers-host-guide/), [D2 Raid Guide](https://d2raidguide.com/pages/dungeon-guides/VespersHost.html), [Vaexil](https://destiny2.vaexil.tv/guides/dungeons/vespers-host) y [Polygon](https://www.polygon.com/destiny-2-guide-walkthrough/465662/vespers-host-dungeon-guide-walkthrough-corrupted-puppeteer). Síntesis original; las recomendaciones de coordinación son propuestas, no requisitos de clase. Pendiente prueba en partida y validación de nombres en el cliente español. No se incorporan imágenes de terceros, secretos ni catalizador.

## Profecía — guía de campo (5 de diciembre de 2026)

[Guía pública](https://fran1599.github.io/laboratorio-client-side-processing/site/experimentos/guia-destiny-2/guias/mazmorras/profecia.html). 12 etapas, 67 acciones marcables, tres encuentros, vista detallada y rápida, roles sugeridos para dúo, diagramas conceptuales de la mecánica y seguimiento de pilares, plagas y orientaciones. Progreso independiente `profecia-guia-v1`. Fuentes consultadas: [Vaexil](https://destiny2.vaexil.tv/guides/dungeons/prophecy) (verificada 1 de agosto de 2026), [ThePsychDr](https://thepsychdr.com/destiny/dungeons/prophecy), [D2 Wiki](https://d2.destinygamewiki.com/wiki/Prophecy), [Bungie](https://www.bungie.net/7/es/News/article/49301). Síntesis original, sin redistribución de imágenes. Recorrido normal; no incluye secretos ni builds personales. Pendiente validación en el cliente localizado y prueba funcional en partida.

## Espira de la vigía — 5 de diciembre de 2026

[Guía pública](https://fran1599.github.io/laboratorio-client-side-processing/site/experimentos/guia-destiny-2/guias/mazmorras/espira-de-la-vigia.html): 14 etapas, 74 acciones, tres encuentros, vistas rápida y detallada, roles dúo, seguimiento y esquema original de circuitos. Clave `espira-vigia-guia-v1`. Síntesis propia basada en [Shacknews](https://www.shacknews.com/article/133423/spire-of-the-watcher-guide), [GamesRadar+](https://www.gamesradar.com/destiny-2-spire-of-the-watcher-dungeon-guide/) y [Vaexil](https://destiny2.vaexil.tv/guides/dungeons/spire-of-the-watcher). Pendiente prueba en juego y terminología española. No contiene secretos ni inventario personal. Se conserva Profecía.

## Estándar de campo 0.2 — 6 de diciembre de 2026

Las cuatro guías existentes incorporan preparación previa con casillas, índice de secretos y avisos opcionales contextualizados, referencias visuales y recomendaciones de equipo por encuentro. Se preservan claves e identificadores previos; las marcas adicionales tienen una clave independiente por guía. Equilibrio adopta la presentación compacta, el modo detallado inicial y acciones marcables conservando su motor y enlaces. La referencia de diseño es Espira de la vigía.

[Documento rector en Drive](https://docs.google.com/document/d/1sK31lwBDzO7erfN6P_WqfR2og30AFB2GTTXHpG-kUUA/edit), sección 10. Las descripciones históricas anteriores no reflejan estos anexos. Capturas de terceros: enlaces a fuentes, no incrustación sin autorización; esquemas propios claramente identificados. No se garantiza una lista exhaustiva de desafíos rotativos, contratos activos, secretos o nombres en español. Quedan por completar variantes avanzadas de Rogue Network/Director Access, recorrido de reliquias de The Way Between y ubicación contextual de todas las efigies; también prueba funcional en juego y navegador. No hay importación de inventario ni datos personales.

## Arquitectura 0.3 — 6 de diciembre de 2026

Fuente canónica: `content/knowledge.json`; presentación: `assets/guide.css` y `assets/guide.js`; [modelo, decisiones y operación](architecture.md). Los cuatro HTML históricos y los índices se generan desde `assets/guide-template.html` y `build.mjs`. Para agregar una guía, registrar su ruta y datos en el JSON y ejecutar sync; no editar HTML generados. Ejecutar `node experiments/guia-destiny-2/sync.mjs` antes de `node experiments/guia-destiny-2/validate.mjs`. Las secciones de arquitectura anteriores son históricas. Las claves de progreso anteriores se leen una vez y se conservan para rollback. Pendiente prueba real y validación de contenidos; sin fotos ajenas incrustadas.

## Operaciones hito — primera ampliación (6 de diciembre de 2026)

Cuatro recorridos iniciales (Hora cero, El susurro, Presagio y Operación: Escudo de serafín) y siete referencias de catálogo pendientes. Se conserva íntegramente el contenido de mazmorras. La categoría `hito` usa el mismo motor y plantilla; `hitoDirectory` distingue las referencias externas de las guías disponibles. Fuentes y enlaces en el JSON. Sin imágenes ajenas ni datos de inventario; pendiente prueba en juego y verificación de secretos avanzados. Abrir desde `guias/hitos/`.

## Operaciones hito — segunda ampliación (6 de diciembre de 2026)

Ocho guías nuevas, 68 pasos: Despersonalización, La caída del kell, Heliostato, Bis, Estrellas errantes, Vox Obscura, Avalon y Ofrenda (desbloqueo y tres misiones). Se corrige la omisión de Avalon al contrastar el catálogo. Doce guías de hitos y cuatro mazmorras. Recorridos iniciales, pendientes de validación en juego, localización secundaria y secretos exhaustivos. Se preservan las guías anteriores.

## Catálogos comparativos v0.4 — 6 de diciembre de 2026

Once mazmorras (cuatro con guía) y doce recorridos excepcionales (Ofrenda agrupada). Dashboard por categoría, búsqueda, filtro de disponibilidad, orden ascendente/descendente por dificultad, duración, fecha original, nombre, pasos o guardianes. Fichas de contexto histórico, recompensas y acceso; cronología por estreno. Dificultad, tiempo y guardianes recomendados son estimaciones editoriales para planificar en dúo, no métricas oficiales. Se mantienen las 16 guías y los 169 pasos. Pendiente verificar visualmente en navegadores y en juego.

### Configuraciones por clase
Las 16 guías incluyen recomendaciones compartidas y tres fichas de clase (Cazadora, Titán, Hechicera), con subclase principal y alternativa, excepcional, habilidades, estadísticas, modificadores y aplicación al encuentro. Perfiles reutilizables y fuentes en knowledge.json; se mantiene la preferencia solar existente de Cazadora. Orientación PvE, sin pruebas en juego ni archivos DIM.
