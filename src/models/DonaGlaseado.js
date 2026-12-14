import { Dona } from "./Dona";

export class DonaGlaseado extends Dona {
   constructor(id, img, promocion = null) {
      const presentaciones = ["Bandeja", "Paleta", "Caja"];
      const info = [
         {
            cantidad: 12,
            precio : 3500
         },
         {
            cantidad: 20,
            precio : 5000
         },
         {
            cantidad: 25,
            precio : 7000
         }
      ]
      super(id, "Glaseado", img, presentaciones,promocion);
      this.info = info;
   }
}
