export class Promocion {
   constructor(nombre, cantidad, precio) {
      const presentaciones = ["Bandeja", "Paleta", "Caja", "Bolsita + Sticker"];
      this.nombre = nombre;
      this.cantidad = cantidad;
      this.precio = precio;
      this.presentaciones = presentaciones;
   }
}
