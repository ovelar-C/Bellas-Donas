//validamos los datos
//validamos strings
// validamos los boolenaos
// validamos los numeros
export function validarLongitud(dato) {
   return dato.trim().length > 150;
}

export function validarString(dato) {
   if (!dato || typeof dato !== "string" || !dato.trim()) {
      return false;
   }
   return true;
}

export function validarBooleanos(dato) {
   return typeof dato === "boolean";
}

export function validarNumber(dato) {
   //todos las condiciones deber ser true
   // si una es false todo lo es
   return typeof dato === "number" && Number.isFinite(dato) && dato > 0;
}
