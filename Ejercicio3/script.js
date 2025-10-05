//Ejercicio 3

const estanteria = {
  libros: [
    { nombre: 'El caballero oscuro', autor: 'Frank Miller', leido: false },
    { nombre: 'El mundo amarillo', autor: 'Albert Espinosa', leido: false },
    { nombre: 'Harry Potter y el caliz de fuego', autor: 'J.K. Rowling', leido: true },
    { nombre: 'El Quijote de la Mancha', autor: 'Miguel de Cervantes', leido: false },
    { nombre: 'Berserk', autor: 'Kentaro Miura', leido: true },
    { nombre: 'Iliada', autor: 'Homero', leido: false }
  ],

  /**
   * 
   * 
   */
  log() {
    const { libros } = this;
    let resultado = "";
    for (const libro of libros) {
      const prefijo = libro.leido ? 'Ya has' : 'Aun no has';
      resultado += `${prefijo} leído "${libro.nombre}" de ${libro.autor}.\n`;
    }
    console.log(resultado.trim());
  },

  /**
   * Selecciona y muestra en consola un libro aleatorio que no haya sido leído.
   * Informa al usuario si todos los libros ya han sido leídos.
   */
  sugerencia() {
    const librosNoLeidos = this.libros.filter(libro => !libro.leido);
    
    if (librosNoLeidos.length === 0) {
        console.log('Ya has leído todos los libros de la estantería.');
        return;
    }

    const indiceRandom = Math.floor(Math.random() * librosNoLeidos.length);
    const elementoRandom = librosNoLeidos[indiceRandom];
    console.log(`Te sugiero leer "${elementoRandom.nombre}" de ${elementoRandom.autor}.`);
  }
};

// --- Verificación del funcionamiento ---
console.log('\n--- Estantería de Libros ---');
console.log('Listado de estado de libros:');
estanteria.log();

console.log('\nSugerencia de lectura:');
estanteria.sugerencia();


