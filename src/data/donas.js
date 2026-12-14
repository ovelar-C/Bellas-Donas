import { DonaChocolate } from "../models/DonaChocolate";
import { Promocion } from "../models/Promocion";
import { DonaGlaseado } from "../models/DonaGlaseado";
//imagenes
import chocolate from '../assets/chocolatebandeja.jpg'
import glaseado from '../assets/glaseado.jpg'
import bandejapromochocolate from '../assets/bandejachocolate.png'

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
      bandejapromochocolate,
      promoChocolate
   ),
   new DonaGlaseado(
      4,
      glaseado,
      promoGlaseado
   )
]
