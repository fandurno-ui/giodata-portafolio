# Autopartes — V0.70

Caso independiente con datos ficticios, USD, 700 referencias de repuestos y accesorios y 50 clientes. Se preservan B01–B08 y los enlaces antiguos. No modifica archivos compartidos, perfil, Energía ni GyF.

## Arquitectura y supuestos
- Centro de control B01, ventas B02, stock B03, compras B04, comparación de asignación B05, clientes B06, garantías B07, objetivos y planificación B08.
- Demanda determinista común entre escenarios, existencias y costos medios diarios, órdenes con fechas previstas y recepciones observadas, no stock negativo. Los escenarios difieren en frecuencia de revisión, reserva, demora de abastecimiento y tasa de reclamos. Perfecto no implica que se cubra el 100% ni que sea económicamente óptimo.
- Fecha operativa 2025–2026; períodos al cierre; proyección ilustrativa 3/6 meses. Capital inmovilizado estimado por cobertura y no rotación, no ahorro ni utilidad neta. USD de ejemplo sin conversión cambiaria. Compras agrupadas de manera ilustrativa; no son órdenes reales.
- No almacena ventas reales ni datos personales. Guarda filtros y parámetros en sessionStorage local. No programa compras ni automatiza decisiones externas.

## Validación
89 comprobaciones funcionales y 2.555.000 balances diarios por SKU y escenario, mediante ejecución JavaScript y DOM simulado. Verificados módulos, filtros, navegación, escenarios, corte temporal, presupuestos 0/100/25000, 3/6 meses y ausencia de NaN/Infinity en las vistas probadas. No se verificó renderizado real en navegador ni dispositivos; queda pendiente validar espaciado, contraste y responsive con Chrome. Versiones anteriores preservadas en Git.

## Resultados de referencia — diciembre 2026 al día 30, alcance total
- historical: atención 89.8%, ventas USD 68910, inventario USD 197933, referencias en riesgo 116
- perfect: atención 98.6%, ventas USD 75557, inventario USD 327062, referencias en riesgo 27
- normal: atención 93%, ventas USD 71180, inventario USD 235582, referencias en riesgo 65
- chaos1: atención 78.7%, ventas USD 60404, inventario USD 148639, referencias en riesgo 206
- chaos2: atención 63.5%, ventas USD 47551, inventario USD 113008, referencias en riesgo 293
