const redondear2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100;

// Única función que decide si una actividad se paga "por surco" (y por lo
// tanto debe ponderarse por metros_surco en vez de sumar el avance crudo).
export function esActividadPorSurco(nomCortoUnidad) {
  return (nomCortoUnidad || "").toString().trim() === "SCO";
}

export function buscarTabla(realmInstance, codigoLote, codigoNave, codigoTabla) {
  const resultado = realmInstance
    .objects("Tablas")
    .filtered(
      "CodigoLote == $0 AND CodigoNave == $1 AND CodigoTabla == $2",
      Number(codigoLote),
      String(codigoNave),
      Number(codigoTabla)
    );
  return resultado.length > 0 ? resultado[0] : null;
}

export function buscarExcepcion(realmInstance, codigoLote, codigoNave, codigoTabla, numeroSurco) {
  const resultado = realmInstance
    .objects("SurcoExcepcion")
    .filtered(
      "CodigoLote == $0 AND CodigoNave == $1 AND CodigoTabla == $2 AND NumeroSurco == $3",
      Number(codigoLote),
      String(codigoNave),
      Number(codigoTabla),
      Number(numeroSurco)
    );
  return resultado.length > 0 ? resultado[0] : null;
}

// Calcula el avance efectivo (ponderado por metros de surco) para actividades
// por surco. `registros` es un arreglo de objetos con al menos
// { surco, avanceAcum }. Un surco sin excepción registrada usa los metros
// normales de su tabla; el denominador siempre es el normal de la tabla,
// aunque el surco sea una excepción.
export function calcularAvanceEfectivoSurcos(
  registros,
  { codigoLote, codigoNave, codigoTabla },
  realmInstance
) {
  const tabla = buscarTabla(realmInstance, codigoLote, codigoNave, codigoTabla);

  if (!tabla || !tabla.MetrosSurco) {
    console.warn(
      `[calcularAvanceSurcos] No se encontró MetrosSurco para lote=${codigoLote} nave=${codigoNave} tabla=${codigoTabla}; se usa el avance crudo sin ponderar.`
    );
    return redondear2(
      (registros || []).reduce((acc, r) => acc + (r.avanceAcum || 0), 0)
    );
  }

  const metrosNormal = tabla.MetrosSurco;

  const total = (registros || []).reduce((acc, registro) => {
    const excepcion = buscarExcepcion(
      realmInstance,
      codigoLote,
      codigoNave,
      codigoTabla,
      registro.surco
    );
    const metrosSurco = excepcion ? excepcion.MetrosSurco : metrosNormal;
    const contribucion = (registro.avanceAcum || 0) * metrosSurco / metrosNormal;
    return acc + contribucion;
  }, 0);

  return redondear2(total);
}

// Metros reales de UN surco individual: su excepción si existe, si no los
// metros normales de la tabla. Se usa para mostrar el dato en el cuadrito
// de la pantalla de surcos.
export function obtenerMetrosDeSurco(
  realmInstance,
  { codigoLote, codigoNave, codigoTabla },
  numeroSurco,
  metrosNormal
) {
  const excepcion = buscarExcepcion(realmInstance, codigoLote, codigoNave, codigoTabla, numeroSurco);
  return excepcion ? excepcion.MetrosSurco : metrosNormal;
}

// Metros normales de surco de una tabla (metros_surco de dmc1097), 0 si la
// tabla no se ha sincronizado todavía.
export function obtenerMetrosNormalTabla(realmInstance, { codigoLote, codigoNave, codigoTabla }) {
  const tabla = buscarTabla(realmInstance, codigoLote, codigoNave, codigoTabla);
  return tabla?.MetrosSurco || 0;
}

// Metros reales trabajados: suma de avanceAcum * metros del surco (sin
// normalizar contra el rendimiento), a diferencia de
// calcularAvanceEfectivoSurcos que sí divide entre los metros normales.
export function calcularMetrosTrabajados(registros, { codigoLote, codigoNave, codigoTabla }, realmInstance) {
  const metrosNormal = obtenerMetrosNormalTabla(realmInstance, { codigoLote, codigoNave, codigoTabla });

  const total = (registros || []).reduce((acc, registro) => {
    const metrosSurco = obtenerMetrosDeSurco(
      realmInstance,
      { codigoLote, codigoNave, codigoTabla },
      registro.surco,
      metrosNormal
    );
    return acc + (registro.avanceAcum || 0) * metrosSurco;
  }, 0);

  return redondear2(total);
}
