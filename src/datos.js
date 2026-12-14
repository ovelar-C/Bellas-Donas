import chocolate from './assets/chocolatebandeja.jpg'
import glaseado from './assets/glaseado.jpg'
import bandejapromo from './assets/bandejachocolate.png'

export const donas = [
    {
        tipo: "Chocolate",
        precio: [5000,7500,10000],
        img : chocolate,
        modo: ["Blanco", "Negro", "Mixto"],
        presentacion : ["Bandeja", "Paleta", "Caja"]
    },
    {
        tipo: "Glaseado",
        precio: [3500,5000,7000],
        img : glaseado,
    }
];
export  const promos = [
    {
        id:1,
        promo: "Glaseado",
        precio : 25000,
        cantidad : 30,
        img : glaseado
    },
    {
        id:2,
        promo: "Chocolate",
        precio: 30000,
        cantidad: 30,
        img : bandejapromo
    }
]

export const unidades = [12,20,25];
