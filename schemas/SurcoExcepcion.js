export const SurcoExcepcionSchema = {
  name: "SurcoExcepcion",
  properties: {
    CodigoTemporada: "int",
    CodigoLote: "int",
    CodigoNave: "string",
    CodigoTabla: "int",
    NumeroSurco: "int",
    MetrosSurco: "double",
    Motivo: "string?",
    idCompuesto: "string"
  },
  primaryKey: "idCompuesto"
};
