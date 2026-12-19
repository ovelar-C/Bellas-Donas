import { DonaChocolate } from "../models/DonaChocolate";
import { Promocion } from "../models/Promocion";
import { DonaGlaseado } from "../models/DonaGlaseado";
//imagenes
import chocolate from '../assets/chocolatebandeja.webp'
import glaseado from '../assets/glaseado.webp'
import promochocolate from '../assets/promochocolate.webp'

//CREAMOS PROMOCIONES
const promoChocolate = new Promocion(
   "Promo Chocolate",
   30,
   30000
);
const promoGlaseado = new Promocion(
   "Promo Glaseado",
   25,
   25000
);
//COmposición
// donas comunes
//
export const donasComunes = [
   new DonaChocolate(1, chocolate),
   new DonaGlaseado(2, glaseado),
];
//donas promos
export const donasPromos = [
    new DonaChocolate(
      3,
      promochocolate,
      promoChocolate
   ),
   new DonaGlaseado(
      4,
      glaseado,
      promoGlaseado
   )
]
