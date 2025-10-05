//ejercicio 2 
const carrito = {
  productos: [
    {
      nombre: 'papel higienico',
      unidades: 4,
      precio: 5,
    },
    {
      nombre: 'chocolate',
      unidades: 2,
      precio: 1.5,
    }
  ],
  /**
   * Calcula el precio total de la compra sumando el coste de todos los productos.
   * El coste de cada producto se obtiene multiplicando sus unidades por su precio unitario.
   * @returns {number} 
   */
  getPrecioTotal() {
    let precioTotal = 0;
    for (let i = 0; i < this.productos.length; i++) {
      precioTotal += this.productos[i].unidades * this.productos[i].precio;
    }
    return precioTotal;
  }
};



console.log('--- Ejercicio 2: Carrito de la Compra ---');
console.log('Productos en el carrito:', carrito.productos);
console.log(`El precio total del carrito es: ${carrito.getPrecioTotal()}`); 


