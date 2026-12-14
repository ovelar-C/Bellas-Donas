import { Dona } from "./Dona";

export class DonaChocolate extends Dona {
   constructor(id, img, promocion = null) {
      const presentaciones = ["Bandeja", "Paleta", "Caja"];
      const tipos = ["Blanco", "Negro", "Mixto"];
      const info = [
         {
            cantidad: 12,
            precio : 5000
         },
         {
            cantidad: 20,
            precio : 7500
         },
         {
            cantidad: 25,
            precio : 10000
         }
      ]
      super(id, "Chocolate", img, presentaciones, promocion);
      this.tipos = tipos;
      this.info = info;
   }
}
