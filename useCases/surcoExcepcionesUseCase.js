
import { ObtenerExcepcionesSurcoPorUsuario } from "../services/ObtenerExcepcionesSurcoService";

export async function syncSurcoExcepciones(realmInstance, codigo, codigoTemporada, token) {
    try {

        const respuesta = await ObtenerExcepcionesSurcoPorUsuario(codigo, codigoTemporada, token);

        if (respuesta !== undefined && respuesta.estado !== 1) {

            return false;
        }

        const resultado = guardarExcepcionesEnRealm(realmInstance, respuesta);

        return resultado;
    } catch (error) {
        throw error;
    }
}


async function guardarExcepcionesEnRealm(realmInstance, data) {

    try {
        if (realmInstance.objects("SurcoExcepcion") !== null && data !== undefined) {
            realmInstance.write(() => {

                realmInstance.delete(realmInstance.objects("SurcoExcepcion"));

                data.excepciones.forEach(excepcion => {
                    const idUnico = `${excepcion.codigoLote}-${excepcion.codigoNave}-${excepcion.codigoTabla}-${excepcion.numeroSurco}`;

                    realmInstance.create(
                        "SurcoExcepcion",
                        {
                            idCompuesto: idUnico,
                            CodigoTemporada: parseInt(excepcion.codigoTemporada),
                            CodigoLote: parseInt(excepcion.codigoLote),
                            CodigoNave: excepcion.codigoNave,
                            CodigoTabla: parseInt(excepcion.codigoTabla),
                            NumeroSurco: parseInt(excepcion.numeroSurco),
                            MetrosSurco: parseFloat(excepcion.metrosSurco),
                            Motivo: excepcion.motivo
                        },
                        "modified"
                    );
                });
            });

            return true;
        }

        else {
            return false;
        }


    } catch (error) {
        throw error;
    }


}
