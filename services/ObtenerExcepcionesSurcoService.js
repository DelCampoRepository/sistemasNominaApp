import { apiFetch } from "./apiClient";

export async function ObtenerExcepcionesSurcoPorUsuario(codigo, codigoTemporada, token) {
   return apiFetch(`/SurcoExcepciones/${codigo}/${codigoTemporada}`, {
       method: "GET",
       headers: {
           "Content-Type": "application/json",
           Authorization: `Bearer ${token}`
       }
   });
}
