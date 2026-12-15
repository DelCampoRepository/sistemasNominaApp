# Notas de versión

## 2.0.1 (build 3)

### Correcciones
- **Surcos fraccionados que se completaban solos.** Un surco con avance
  fraccionado de un día anterior (ej. 0.50) podía aparecer como completo
  (1.0) sin que nadie capturara la fracción restante, simplemente al
  presionar "Agregar avances" para guardar otros surcos del día. Causa:
  la cuadrícula reutilizaba el mismo estado para "esto ya se guardó hoy" y
  "esto solo se está mostrando como referencia de un ciclo anterior", y el
  guardado volvía a escribir ese avance histórico con la fecha de hoy.
- **Un aporte borrado en "Ver aportes" reaparecía al confirmar.** Por la
  misma causa anterior: al eliminar un aporte repetido desde el modal de
  aportes de un surco fraccionado y luego presionar "Agregar avances", el
  aporte recién borrado se volvía a crear con la fecha de hoy.
  Ahora el guardado solo re-escribe un surco si el aporte de ese empleado
  en ese surco tiene de verdad un registro fechado hoy (fue tocado en esta
  sesión o ya estaba guardado hoy), nunca un avance histórico que solo se
  estaba mostrando.

## 2.0.0 (build 2)

### Nuevo
- **Ponderación por metros en "Avance por surcos".** El jornal visual de
  actividades por surco (unidad "SCO") ahora pondera cada surco marcado
  por sus metros reales (`metros_del_surco / metros_normal_de_la_tabla`)
  en lugar de sumar el avance crudo, usando el catálogo de "excepciones de
  surco" cuando un surco mide distinto al normal de su tabla.
- Nuevos indicadores en el modal de surcos y en la tarjeta de actividades
  registradas: **Trabajado (m)** y **Avances reales**.
- Fecha trabajada visible arriba del número en cada cuadro de surco, y
  metros del surco debajo del número.
- Control de versión interno de la app, visible en la pantalla de inicio
  de sesión (`v{versión} (build {build})`).

### Correcciones
- **Bloqueo de surcos corrido un día cuando "ayer" caía en domingo.** La
  ventana de "días de frecuencia de surcos" (bloqueo de 7 días) usaba por
  error la misma regla especial de fin de semana pensada para la
  duplicación de empleados del día anterior, adelantando o atrasando un
  día el bloqueo cuando el cálculo cruzaba un domingo.
- **Surcos cortados en los bordes en tablets medianas.** El modal de
  "Avance por surcos" ocupa solo el 65% del ancho de pantalla en tablets;
  la cuadrícula ahora mide su propio contenedor y ajusta columnas y ancho
  de cada cuadro en lugar de usar el ancho completo de la pantalla.
- **Botón "Continuar" fuera de pantalla en celulares.** La lista de pasos
  de la pantalla de carga (ya con 7 pasos) empujaba el botón de
  continuar/regresar fuera del área visible en pantallas chicas; ahora la
  lista de pasos se desplaza dentro de su propio contenedor y el botón
  queda siempre visible.
- Filtro defensivo en el servidor para registros de `SurcosAvances`
  duplicados o con número de surco no listado en `Surcos`, que podían
  llegar desde versiones antiguas de la app.
