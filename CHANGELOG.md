# Historial de versiones

## 0.7 — 30/12/2026
- 26 pantallas: A01–A09 Energía, B01–B08 Autopartes y C01–C09 GyF Technology. Nuevos módulos con cuatro KPIs y cuatro gráficos.
- Navegación desde las tres tarjetas, filtros persistentes por sesión y parámetros energéticos configurables.
- Histórico original de energía conservado. Datos comerciales reproducibles mediante reglas deterministas; datos adicionales energéticos sintéticos relacionados con el histórico.
- Validación local de los modelos y de la representación de los 25 módulos nuevos en Chromium (1366×768 y ejemplos móviles); no equivale a verificación de la publicación externa.

## 0.6 — 30/12/2026
- Negocios independientes: 12 centrales fijas de 25 MW (300 MW) y flota móvil de 100 MW; total 400 MW. Nombres provinciales y códigos estables, datos simulados fijos por día y operación.
- Disponibilidad primero; todos los días en eje diario, meses sin año; proyección aditiva con histórico inalterado.
- Evolución de consumo específico, velocímetro de recepción de envíos cerrados y alertas por selección. Se mantiene el componente variable de USD 3/MWh.

## 0.5 — 29/12/2026
- Incorporación del layout ejecutivo de energía (Aggreko) y navegación desde la portada.
- Indicadores, tendencias mensuales y diarias, demanda frente a entrega, combustible, alertas y proyección de 3/6 meses con datos simulados.
- Tarifa variable 3 USD/MWh; disponibilidad objetivo 98%, umbral crítico provisional 95%; combustible de referencia 250 L/MWh.

## 0.4 — 29/12/2026
- Portada de escritorio ajustada a la altura útil del navegador, conservando las tarjetas verticales y el pie visible.
- Fondo de 1920 × 1080 píxeles, reescalado desde el recurso aprobado, con degradado y sin icono duplicado.
- Verificación local en Chromium a 1632×731, 1920×900, 1920×1080, 1366×600 y 1024×550; móvil con desplazamiento natural.

## 0.3 — 29/12/2026
- Portada personal de Federico Andurno con diseño visual aprobado.
- Verde principal #4AA37E; estilos compartidos y adaptación móvil.
- Fotografías ilustrativas extraídas de la referencia aprobada.
- Tarjetas de proyectos todavía sin navegación hasta desarrollar sus contenidos.

## 0.2
- Limpieza de la portada; Accesorios de autos reemplaza AleTopo.

## 0.1
- Configuración inicial del sitio.

## 0.8 — piloto Aggreko
- Identidad minimalista de energía: tarjetas claras, verdes suaves, gráficos más ligeros, estados discretos.
- Cuatro niveles de alarma calculados y vista de escenarios de prueba en A01, sin modificar la base histórica. Los módulos A02–A09 califican controles disponibles; facturación sin conciliación no se clasifica artificialmente.
- Autopartes y GyF conservan su diseño 0.7.

## 0.9 — Centro de Control de Operaciones
- A01 mapa geográfico diario de 12 centrales y 100 móviles de Buenos Aires con agrupación por zoom; capas de generación, combustible, consumo, planificación, mantenimiento, logística y alarmas.
- 400 equipos simulados, balances de centrales con 3 tanques externos de 50.000 L y 25 internos de 1.288 L; recepciones de 33.000 L y plazo de 8 h. Se recalculan recepciones/stock fijo, sin modificar generación ni consumo históricos.
- Resumen anterior conservado en resumen-historico.html. Datos geográficos de referencia: Natural Earth (dominio público), versión simplificada de world.geo.json; coordenadas de instalaciones ficticias.
- Flota móvil sin detalle de abastecimiento. Mantenimiento y planificación futura ilustrativos, no telemetría.

## 0.10 — rediseño COA
- Fondo blanco, mapa a todo el ancho, límites de 24 jurisdicciones, resumen al pasar el cursor y detalle bajo demanda. Selección, zoom, capas y cálculos existentes conservados.
- Geometría simplificada para visualización: SimpleMaps, archivo https://github.com/amaprieto/ar-geojson/blob/main/provincias%20(2).geojson. No es cartografía catastral.

## 0.11 — composición vertical del COA
- Mapa a la izquierda, demanda/entrega, planificación y alarmas apiladas a la derecha. Cuatro KPIs superiores y detalle bajo demanda conservados.
- Encuadre de Argentina completa y botón Zona operativa; SVG ajustado al ancho y alto reales sin deformar la cartografía. Etiquetas de fechas completas y mayor área para alarmas.

## 0.12 — KPIs laterales
- Cuatro indicadores en cuadrícula 2 × 2, arriba de demanda y entrega en la columna derecha. Mapa ocupa la altura completa bajo el encabezado. Se conservan capas, filtros y detalle bajo demanda; sin cambios en datos o cálculos.

## 0.13 — corrección funcional del COA
- Etiquetas de mapa con detección de colisiones; semáforo de verdes, amarillo y rojo. Capas con indicadores, explicación y marcadores propios. Planificación con fecha seleccionable, demanda vs capacidad estimada y margen. Logística separada de autonomía; resumen contextual y estado general.
- Mantenimiento simulado distribuye indisponibilidad entre preventivos, admite servicios en etapas y mantiene generación y disponibilidad agregadas. Rojo de central: >=12% de equipos vencidos o atraso >=100 h; cada equipo vencido sigue rojo. Intervalos y severidad son supuestos de demostración.

## 0.14 — identidad visual Aggreko (A01 COA)
- Referencia visual aprobada: blanco y gris, textos oscuros, acentos naranja; bloque negro común para los tres filtros con etiquetas e iconos claros.
- Cartografía gris y selección discreta; colores de estado originales conservados para identificar riesgos. Plan de generación aprovecha el ancho con escala y barras naranja/gris; rojo si demanda supera capacidad. Sin cambios en datos ni lógica operativa.

## 0.15 — escenarios de empresa
- Cuatro escenarios seleccionables en la franja superior del COA (Perfecto, Normal, Caos 1 y Caos 2) y retorno al histórico. Cambian disponibilidad, generación, consumo, mantenimiento, stock, tránsito y planificación, con demanda diaria de base conservada. No se escribe sobre el histórico.
- Indicadores y mapa usan Óptimo, Normal, En riesgo y Crítico; los nombres Caos quedan reservados a las opciones de simulación. Escenarios limitados al COA, incluidas capas A02/A06.

## 0.16 — diagnóstico de alertas
- El mapa y los equipos usan el mismo indicador de cumplimiento, no simplemente si el generador encendió. Ficha de central con causa cuantificada, semáforo por equipo, entregado/solicitado, estado individual y equipos sin demanda en gris. Diagnósticos específicos por capa y detalle general ordenado por gravedad. Las simulaciones ya no asignan demanda artificial a equipos originalmente sin despacho. KPI global identificado. Histórico intacto.

## 0.17 — estado operativo vs. cumplimiento de generación
- El mapa fijo conserva el cumplimiento contractual por central; la capa de generación en los equipos muestra el estado físico diario. Verde si generó sin restricción registrada; rojo solo si una avería simulada impide generar; amarillo para intervención/restricción o falta de causa; gris para reserva disponible. Las otras capas mantienen sus propios indicadores.
- Los escenarios distribuyen indisponibilidad entre equipos individuales (averías completas en escenarios de riesgo y mantenimiento planificado en normal), en vez de reducir uniformemente la carga de todos. El despacho diario asignado no se reoptimiza automáticamente; reservas no despachadas permanecen visibles. Histórico original intacto; no se atribuyen averías a históricos sin causa registrada. La carga instantánea no se infiere a partir de MWh diarios.

## 0.18 — presentación de proyectos en portada
- Panel lateral translúcido con objetivo, tres beneficios y enlace a cada tablero; cierre por botón, Escape o clic exterior. Se mantiene la portada original, los enlaces sin JavaScript y la navegación modificada con Ctrl/Cmd. Acento naranja para energía, verde de portafolio para autopartes y GyF. No se modifican los tableros ni sus datos.

## 0.19 — reapertura de presentación al regresar
- Las tarjetas apuntan a la presentación del proyecto, no al tablero. Solo el botón Ingresar navega al tablero; enlaces de retorno usan la portada versionada. El diálogo se reinicia al salir y volver (incluida restauración del historial del navegador). La portada mantiene el diseño 0.18; sin modificaciones en cálculos o datos.

## 0.20 — rutas explícitas y versionadas
- La portada entra a cada tablero por index.html?v=0.20; los enlaces de retorno apuntan a ../../index.html?v=0.20. Evita reutilizar las rutas antiguas sin versión que seguían en caché. Las tarjetas continúan apuntando a la presentación, nunca al tablero. Sin cambios en el diseño ni cálculos.

## 0.21 — navegación e identidad unificadas
- Botones Anterior y Portafolio negros, códigos P00/A01–A10/B/C visibles; navegación superior única para Aggreko, sin menú lateral. A10 identifica el resumen histórico. Identidad blanco/gris/naranja/negro compartida; semáforo semántico independiente. Las demás empresas conservan su color y estructura, con navegación común.
- Escenario y fecha operativa compartidos. En análisis mensual/anual se sustituye únicamente el día simulado con el mismo cálculo del COA; los demás días siguen históricos. No se propaga el inventario a los días siguientes. Seguridad y LATAM se mantienen independientes. Se conservan datos originales, rutas de presentación y versión anterior.

## 0.22 — lectura visual del centro de control
- Tanques con anillo de llenado y autonomía; fondo blanco, provincias gris claro; cisterna semirremolque sin elemento superior, marcador gris sin viajes; llave inglesa en mantenimiento.
- Plan de generación combinado (demanda en barras, capacidad en línea, déficit rojo), totales y días con riesgo, fecha seleccionable y valores al pasar el mouse. Estado general con cuatro sectores iguales, números y líneas de idéntico color; selección destaca operaciones sin ocultar contexto.
- Normal simula 2–3 alertas en centrales fijas (mantenimiento, consumo, combustible según fecha), sin introducir textos ficticios de alerta ni modificar histórico. Flota móvil no recibe alertas artificiales de combustible. Escenarios compartidos por módulos. Versionado de rutas 0.22.

## 0.23 — distribución del centro de control
- Fondo del mapa gris suave #F5F6F8; provincias #E0E3E7. Generación mensual de enero a diciembre con barras de entrega y línea discontinua de demanda; cierre según fecha operativa, mes parcial identificado, meses futuros sin datos. Selección de mes consulta cumplimiento mensual sin cambiar fecha operativa del mapa.
- Fila inferior compartida: indicador circular de demanda/entrega y plan de próximos siete días, con gráficos de proporciones conservadas. Se conserva el resumen contextual de las demás capas, la selección de fechas y el estado general equilibrado. El mínimo de cumplimiento es 96%; crítico por debajo, riesgo 96–<97, normal 97–<99, óptimo ≥99. Los KPI de generación y cumplimiento agregados muestran el estado de su propio valor; las alarmas mantienen el detalle por central. No se altera la condición física de los equipos.
- Histórico intacto; escenario sustituye solo el día operativo. Para grupos móviles no hay histórico individual: los gráficos históricos y planificación usan la flota completa y lo identifican. En pantallas bajas se permite desplazamiento para evitar deformación.

## 0.24 — corrección de recorte en A01
- Tarjetas de contexto y planificación con filas de cuadrícula explícitas: título y alcance tienen altura intrínseca, el gráfico ocupa únicamente el espacio restante. SVG sin deformación ni desbordamiento; histórico mensual aprovecha mejor el ancho. En pantallas de menor altura se permite desplazamiento de página antes de recortar controles. Se mantienen datos, escenarios, umbrales y distribución aprobada.

## 0.25 — filtros reversibles y escenarios dinámicos
- Mensual: título, alcance y referencias en una fila; elimina nota inferior; dimensiones SVG adaptadas al espacio disponible, conserva meses parciales en tooltip. Selección del mismo mes/día, central, unidad o estado deselecciona; limpiar filtros vuelve al total y conserva fecha y escenario. Botón también en paneles analíticos compartidos y A10. Cambiar escenario vuelve al dato diario; histórico no se reescribe.
- Escenarios: demanda diaria constante; despacho simulado distribuido según disponibilidad y perfil de escenario. Plan de 7 días con ventana de despacho, disponibilidad, preventivos, stock y reposición estimada; sin traslado ficticio de capacidad entre centrales. Déficit rojo si alguna operación no cubre demanda. Flota móvil sin logística de combustible detallada. Modelo ilustrativo, no telemetría ni plan real.

- Al comparar escenarios se mantiene la fecha futura seleccionada; el resumen mensual seleccionado se vuelve a la vista diaria. El detalle de planificación identifica capacidad y causa limitante.

## 0.26 — escenarios en generación mensual A01
- La generación mensual y su indicador circular recalculan todos los días del período hasta el cierre seleccionado con el mismo objetivo de despacho diario que utiliza el escenario operativo. Presión mensual determinista y variación diaria; demanda original intacta. El mes seleccionado permanece al cambiar de escenario. Los rótulos identifican escenario o histórico. No se simulan meses futuros como generación realizada.
- Los módulos analíticos conservan la superposición de un día ya documentada; no se extrapolan balances de combustible o mantenimiento a una trayectoria mensual no validada. El histórico original queda intacto.

## 0.27 — planificación de recursos A10
- Vista de planificación independiente dentro de A10, alternable con histórico. Horizonte 3/6 meses desde el mes siguiente a la fecha operativa; días calendario reales, potencia y horas editables por mes y alcance de negocio/central. Parámetros ilustrativos de consumo e intervalo de servicio. Calendario naranja según demanda/capacidad mensual, cuatro indicadores y detalle reversible por celda. Transporte equivalente solo fijas; mantenimiento a plena carga, insumos y personal como índices, sin prescribir decisiones. El perfil mensual se conserva al cambiar horizonte; cambia al modificar fecha base o alcance. No se altera histórico ni escenarios diarios.
- Resto de mejoras pendientes de A01/A03 y eliminación de módulos no incluidas en esta entrega.

## 0.28 — Consolidación y control directivo
- Serie diaria por escenario única para generación, disponibilidad y consumo; balances consecutivos de combustible fijo, viajes con horario. A01, A03 y A10 comparten fecha de corte. A04 seguimiento de horas por equipo al cierre. Ícono de surtidor con relleno proporcional. Se mantienen datos diarios simulados; no telemetría. Mantenimiento de escenarios modelado al cierre, no trayectoria física predictiva.
- A05 y A07 retirados de navegación; A09 reemplazado por control directivo: recurrencia por oportunidad, comparación, evolución, Pareto MWh, eventos paginados y resumen imprimible. Causas y horarios ficticios etiquetados, sin sugerencias ni evaluación de personas.
- A10 conserva histórico, elimina facturación e incorpora persistencia local por operación/mes base y utilización prevista. Alcance máximo 6 meses. LATAM independiente de escenarios argentinos.
- Accesos contextuales al registro desde módulos; umbrales comunes de cumplimiento y disponibilidad. Se conservan commits anteriores.

- Portada: acceso a perfil profesional separado de la demostración. No se publicaron datos de contacto, CV o LinkedIn sin fuente confirmada.
- Autopartes: evaluación de cobertura hasta la recepción más próxima, comparación habitual/optimizada con presupuesto idéntico y búsqueda de productos. GyF: resultado operativo estimado y saldos de reparaciones según estado. Garantías por cohorte de operaciones observadas al cierre. Ajustes de CSS para evitar recortes al reducir la pantalla.

## 0.29 — Mapa operativo estable e identificación visual
- Encuadre y zoom independientes de escenarios, capas y contenido del panel de alarmas. Tamaño del mapa determinado por la ventana, no por la altura de otras tarjetas. Redimensionado actualiza el lienzo sin alterar la cámara. Encuadre, zona operativa, zoom, arrastre y cambio de negocio conservan su comportamiento explícito.
- Identificador fijo por capa, en naranja/negro/blanco, separado del SVG geográfico. Marcadores de generación con pin y rayo de estado; consumo con medidor, planificación con calendario, estado general con cuadrícula; se mantienen surtidores proporcionales, llaves y camiones. Agrupaciones móviles conservan el número de equipos.

## 0.30 — detalle contextual de logística y planificación
- Logística sustituye las tarjetas individuales no aplicables por solicitudes/recepciones del día, viajes en tránsito, horarios simulados, volumen pendiente, autonomía y stock estimado antes de próxima recepción a plena potencia. Solicitud aproximada al día de despacho; sin inventar pedidos pendientes sin registro. Conserva tanques externos y total interno.
- Planificación presenta demanda/capacidad/margen por día, recursos estimados y preventivos próximos a nivel central; flota móvil a nivel total identificado, sin tarjetas por equipo ni asignaciones ficticias. Resto de capas mantiene detalle por equipo.

## 0.31 — conciliación y control de combustible
- Vista transversal desde A01/A02/A06/A09/A10: remitos y corrección ilustrativa a 15 °C, inventario teórico frente a medición independiente, proveedores/transportistas, calidad documental y tendencia de consumo por equipo (muestras diarias mensuales, no promedios ni telemetría). Tolerancias editables en la vista; alertas y control directivo usan 0,5% de demostración. Registros ficticios, sin atribución de pérdidas ni responsabilidades. La base operativa conserva entradas registradas; conciliación no ajusta automáticamente el inventario.

- Tolerancias de conciliación y de inventario guardadas localmente y compartidas al navegar entre módulos. Estado de los marcadores de combustible/logística contempla incidencias documentales sin alterar la autonomía física. Histórico A10 muestra proporción de remitos verificados dentro de tolerancia y volúmenes corregidos, con pendientes separados.

## 0.32 — navegación por áreas y resumen integral
- A01/A02/A06 organizan las capas en Generación, Combustible, Planificación, Mantenimiento y Estado general, con submenús a mapas y tableros. Combustible reúne stock, consumo, logística, recepción y resumen de las 12 centrales. Móviles excluye abastecimiento, según el alcance del simulador.
- Resumen general por defecto: seis indicadores, matriz interactiva por central, estados con criterios visibles, cierres diarios y filtros de día, mes, año y ventanas de 30/90/180 días; tendencias mensuales de diferencias negativas verificables y eficiencia ponderada por energía. El resumen integral abre todas las centrales aunque se haya seleccionado una en el mapa; otras vistas conservan el alcance. Los datos y factores térmicos siguen siendo simulados.

## 0.33 — identidad visual personal
- Paleta aprobada Cielo #E6F0FA, Océano #2F4E66, Coral #F26B5B (60/30/10 orientativo), limitada a la portada y al perfil. Nuevo diseño responsivo del perfil, navegación interna y enlaces a los tres casos existentes; experiencia y simulaciones diferenciadas. No incorpora intereses personales ni datos de contacto no provistos. Los tableros y sus versiones permanecen intactos.

## 0.34 — perfil híbrido por ramas empresariales
- Título común Control de gestión empresarial. Tres ramas equivalentes y seleccionables: Energía / Generación eléctrica; Comercio / Repuestos y accesorios de autos; Comercio y servicios / Tecnología y telefonía. Inicio neutral, detalles desplegables, URL compartible por rama y navegación atrás/adelante. Cuatro apartados por rama: experiencia, aportes, competencias y proyectos con enlaces directos a módulos existentes. Diferencia alcance laboral, aplicaciones de herramientas y simulaciones. Mantiene colores personales y deja tableros internos intactos.

## 0.35 — perfil ejecutivo visual
- Conserva título y tres selectores sin gráficos. Reduce cada rama a datos/áreas destacadas, conceptos breves y detalle expandible en experiencia y aportes. Energía incluye ~600 MW de alcance laboral estimado (12 × 25 MW + 300 × 1 MW); no confundir con la simulación. Competencias compactas. Mockup SVG sin cifras, únicamente al final de cada rama, con botón directo al tablero y módulos anteriores en detalle optativo. Sin CV ni intereses personales; tableros intactos.

## 0.36 — fotografías en las ramas del perfil
- Cada selector incorpora una miniatura lateral del sector, reutilizando las imágenes ilustrativas existentes. Mantiene el título, subtítulo, orientación profesional, selección accesible y flecha de apertura. Adaptación a pantallas pequeñas; se elimina la imagen repetida al desplegar. Los tres mockups permanecen exclusivamente al final de cada rama, con sus enlaces intactos. No cambia ningún tablero.

## 0.37 — herramientas de análisis y BI
- Sección transversal breve de Microsoft Excel (avanzado) y Microsoft Power BI (conocimientos prácticos, en desarrollo; creación de tableros). Acceso en navegación, diseño responsivo y paleta personal. Sin afirmar certificaciones, dominio avanzado de Power BI o herramientas adicionales no confirmadas. No modifica los casos ni los tableros.

## 0.38 — portada sectorial y alta tensión
- La raíz conserva P00 como entrada. Tarjetas y presentaciones de proyectos por sector, sin nombres de empresas visibles; experiencia laboral conserva Aggreko. Foto real de torres de transmisión al atardecer de Eric Sonstroem (Wikimedia Commons, CC BY 2.0), con crédito, recorte visual y respaldo SVG local sin marcas. Se comparte la foto en el selector Energía del perfil. Tableros internos y cálculos conservados sin modificación.

## 0.39 — fotografía de energía en primer plano
- Sustituye la foto lejana por PylonsSunset-5982.jpg de David R. Tribble (Loadmaster), CC BY-SA 3.0, con torres de transmisión en primer plano y cielo naranja. Actualiza créditos y encuadre en portada y perfil; mantiene estructura y tableros.

## 0.40 — perfil compacto y lectura rápida
- Reduce encabezado y textos redundantes; tarjetas muestran únicamente sector, rubro, miniatura y apertura. Cabecera móvil de una sola fila con regreso al portafolio; mantiene navegación completa en escritorio. Competencias transversales en dos columnas en móvil. Conserva contenido desplegable, herramientas BI, fotografías, mockups y enlaces; portada de entrada y tableros sin cambios funcionales.

## 0.41 — navegación y presentación profesional
- Selección de áreas con desplazamiento al contenido y foco accesible, respetando reducción de movimiento; regreso a selectores desde cada rama y contexto de retorno a los tableros. Sustituye competencias transversales por enfoque visual de cuatro pasos. Agrega LinkedIn público previamente provisto; no publica CV borrador ni correo no confirmado. Presentaciones y vistas previas con tres conceptos por caso, metadata social e imagen PNG. Ajustes responsive y decodificación asíncrona de imágenes; foto Wikimedia conserva respaldo local (descarga original no disponible). No modifica lógica de tableros ni dominio.

## 0.42 — alineación de Mi enfoque de gestión
- Cuadrícula uniforme de cuatro pasos. En móvil se ubican los íconos arriba de los títulos, con alturas de texto homogéneas, dos columnas y filas iguales; se conserva la lectura horizontal en pantallas grandes. Sin cambios en los textos, proyectos ni herramientas.

## 0.43 — perfil orientado al negocio y alcance internacional
- Retira la referencia a formación del enfoque y el bloque de herramientas BI (incluido su enlace de navegación). Energía: generador para 300 equipos móviles, 8 países de Latinoamérica, información internacional y reportes LATAM sin referencia a software. Centro de Control 24/7 y operación continua con icono de monitor. Sexto indicador: ≈1.400 camiones cisterna mensuales en temporada alta, marcado como estimación ilustrativa para centrales fijas (47.250.000 L / 33.000 L = 1.432 cargas equivalentes), no registro histórico. Cuadrícula simétrica en móvil, tablet y escritorio. Sin cambios en los tableros.

## 0.44 — síntesis de indicadores de Energía
- Elimina los párrafos de cálculo debajo de las métricas y el asterisco asociado. Conserva el carácter aproximado de la potencia y la etiqueta Estimación en camiones cisterna. Las bases de cálculo permanecen documentadas en la versión 0.43. Sin otros cambios funcionales.

## 0.45 — simplificación de las ramas profesionales
- Retira el bloque redundante de competencias específicas de las tres ramas. Conserva experiencia, aportes, indicadores, mockups y accesos a tableros. Sin modificaciones a los casos internos.

## 0.46 — enfoque de gestión compacto
- Retira alturas mínimas artificiales y alinea iconos, títulos y descripciones por filas compartidas (subgrid con fallback). Dos columnas en móvil/tablet, cuatro en escritorio; menor separación y padding. Prueba visual del bloque aislado en Chromium a 320, 360, 393, 480, 768, 950, 1024 y 1280 px. Textos, colores, navegación y tableros intactos.

## 0.47 — jerarquía de azules del perfil
- Suaviza el fondo de Qué puedo aportar en las tres ramas a #42647A. Conserva Mi enfoque de gestión en azul océano #2F4E66, acentos coral y textos blancos. Sin otros cambios visuales o funcionales.

## 0.48 — llamado a la acción en las áreas profesionales
- Cada selector incorpora «Ver experiencia y aportes» con acento coral y flecha destacada. Al expandirse indica «Ocultar información». Toda la tarjeta conserva su interacción y navegación existente; no se agrega un botón separado ni se modifica ningún panel de contenido.

## 0.49 — flechas de las áreas profesionales
- Flechas de apertura en naranja coral #C44E38 y de cierre en coral claro #FFAA96, ajustadas al contraste de cada estado. Se conservan los fondos, dimensiones, fotos, textos y comportamiento de las tarjetas.

## 0.50 — círculo coral en las flechas
- Aplica fondo coral sólido #F26B5B y flecha azul oscuro #162E40 en los tres selectores, abiertos y cerrados. Conserva tamaños, contenido y comportamiento.

## 0.51 — ajuste del azul de aportes
- Oscurece ligeramente Qué puedo aportar de #42647A a #395970, manteniendo Mi enfoque de gestión en #2F4E66. Aplica a las tres ramas; sin otros cambios.

## 0.52 — precisión de experiencia comercial
- Aclara que en canales digitales la función era evaluar publicaciones e imágenes y proponer mejoras al equipo responsable, no realizar fotografías. Sin cambios en diseño ni tableros.

## 0.53 — recorrido de las áreas profesionales
- Elimina el acceso Cambiar área al inicio de los tres paneles para no interrumpir la lectura. Conserva Volver a las áreas al final de cada rama, los selectores superiores y el contenido completo.

## 0.54 — encabezado de experiencia comercial
- Ajusta el encabezado de Autopartes a «Experiencia en apoyo comercial · Autopartes». Sin otros cambios de contenido o diseño.

## 0.55 — título de comercio y servicios
- Ajusta el título a «Control de gestión comercial y de servicio técnico». Sin otros cambios de contenido ni diseño.

## 0.56 — simplificar encabezado de servicio técnico
- Elimina la línea redundante «Aplicación de herramientas · Comercio técnico» de la rama Tecnología y telefonía. Conserva título, descripción, indicadores y demás contenido.

## 0.57 — gestión de ventas en servicio técnico y comercio
- Incorpora Gestión de ventas como primer apartado de Mi experiencia en Tecnología y telefonía, diferenciando el seguimiento comercial de inventarios, reparaciones y administración. Conserva los demás contenidos y el diseño.

## 0.58 — alcance de Argentina y Latinoamérica
- Intercambia las posiciones de combustible y Latinoamérica para distinguir la logística argentina. Añade junto a los 8 países una potencia fija estimada de 2.000 MW, bajo el supuesto indicado de aproximadamente 250 MW por país. Mantiene seis indicadores, con etiqueta de estimación y adaptación del valor doble a anchos reducidos. Sin cambios en los tableros ni demás contenidos.

## 0.59 — simplificar indicador de Latinoamérica
- Ordena el bloque como Países de Latinoamérica / 8 / Potencia / 2.000 MW. Conserva el alcance aproximado documentado en 0.58, sin repetir la aclaración dentro de la tarjeta. No modifica otros indicadores ni tableros.

## 0.60 — alcance Argentina y Latinoamérica por separado
- Centro de Control 24/7 junto al encabezado; Argentina con cuatro indicadores y Latinoamérica con tres (8 países, ≈2.000 MW y ≈130 centrales fijas). Potencia y centrales LATAM son aproximaciones aportadas/derivadas del supuesto de 250 MW por país y 15 MW por central, no un inventario histórico verificado. Camiones solo Argentina. Conserva contenido y lógica de los tableros.

## 0.61 — potencia LATAM
- Actualiza la potencia aproximada de Latinoamérica a 3.000 MW por indicación del usuario y recalcula las centrales fijas a ≈200 (3.000 / 15 MW por central). Mantiene 8 países; el nuevo promedio implícito es 375 MW por país. Valores orientativos no verificados como inventario histórico. Sin cambios en otros indicadores ni tableros.

## 0.62 — Argentina en una fila y combustible debajo
- Potencia, centrales fijas y generadores móviles en tres columnas, igual que Latinoamérica. Combustible en franja inferior de ancho completo con icono, valor y descripción. Conserva los valores y la distinción de la estimación de abastecimiento; sin otros cambios.

## 0.63 — alineación de los indicadores energéticos
- Unifica las tres columnas de Argentina y Latinoamérica, los márgenes, iconos, tamaños numéricos, unidades y espaciados. Alinea la franja de combustible a esas mismas guías, con icono y cifra en la primera columna y descripción en las dos siguientes. Compacta el encabezado sin cambiar datos, colores ni otras ramas.

## 0.64 — experiencia en mantenimiento energético
- Incorpora Disponibilidad y mantenimiento en Mi experiencia: seguimiento de horas de equipos y disponibilidad, e información de apoyo a Operaciones. Separa combustible y abastecimiento para evitar duplicación. No atribuye al titular la programación ni ejecución de mantenimientos. Sin cambios en otras ramas o tableros.

## 0.65 — enfoque de gestión integrado
- Fusiona Qué puedo aportar y Mi enfoque de gestión en una cuadrícula sectorial de cuatro aportes, azul océano #2F4E66 y acentos coral. El enfoque general aparece solo si no hay rama seleccionada. Actualiza el acceso de navegación al enfoque visible, mantiene los detalles de experiencia, los indicadores, los mockups y los enlaces a proyectos. Sin cambios en tableros.

## 0.66 — A04 seguimiento de mantenimiento por operación
- Sustituye el listado truncado por una vista completa con selector de central/flota, sincronizado con los filtros generales, resumen por operación y todos los equipos al elegir una central. Prioriza por horas hasta servicio; filtros de estado, fecha de corte y exceso de horas. Usa el mismo modelo de equipos y 300 h entre preventivos, sin programar intervenciones. Conserva KPIs y tres gráficos existentes.

## 0.67 — gráficos de disponibilidad A04
- Escala mensual 90–100% por defecto, ampliable hacia abajo si los datos lo requieren; objetivo 98% (configurable), mínimo y máximo y valores exactos en los puntos. El gráfico por operación usa 0–100%, orden de menor a mayor y colores del estado de disponibilidad (no de generación). No altera la simulación ni el seguimiento de equipos; una serie estable se conserva estable.

## 0.68 — A04 dedicado al mantenimiento
- Renombra A04 a Gestión de mantenimiento. Retira el estado de disponibilidad, KPIs de potencia y disponibilidad, gráficos de disponibilidad y distribución duplicada de horas. Conserva filtros, escenarios, fecha, resumen interactivo de vencimientos, selector de central/flota, listado íntegro de equipos y acceso a recurrencias. No modifica la disponibilidad del COA ni la lógica de simulación. El módulo sigue siendo descriptivo, no emite órdenes de trabajo.

## 0.69 — navegación y escenarios globales de energía
- Barra común después de Anterior/Portafolio en COA (A01/A02/A06), A03/A04/A08, A09, A10 y control de combustible; cinco opciones con puntos de estado, fecha operativa, selección directa de histórico y persistencia al navegar atrás entre módulos. LATAM conserva su modelo independiente. Nombres abreviados, controles en una línea y eliminación de códigos redundantes sobre el título. A04 resalta solo celdas vencidas mayores a cero, y el acceso de disponibilidad de A10 lleva al COA. Sin cambios a los cálculos.
