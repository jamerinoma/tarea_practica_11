// Por Jaime Merino

import readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 1. 	Crear un array de objetos llamado , donde cada objeto representa un producto.
const inventario = [
  { nombre: 'Camisa', precio: 15.99, cantidad: 10 },
  { nombre: 'Pantalón', precio: 25.5, cantidad: 5 },
  { nombre: 'Zapatos', precio: 45.0, cantidad: 0 },
  { nombre: 'Gorra', precio: 8.75, cantidad: 12 }
];

// 2. 	Mostrar todos los productos disponibles (cantidad > 0).
const mostrarDisponibles = () => {
  console.log('\nProductos disponibles:');
  inventario.forEach(producto => {
    if (producto.cantidad > 0) {
      console.log(`- ${producto.nombre} | Precio: $${producto.precio} | Stock: ${producto.cantidad}`);
    }
  });
};

// 3. 	Calcular el valor total del inventario (precio × cantidad de cada producto).
const calcularValorTotal = () => {
  const total = inventario.reduce((acum, prod) => acum + (prod.precio * prod.cantidad), 0);
  console.log(`\n Valor total del inventario: $${total.toFixed(2)}`);
};

// 4. 	Permitir buscar un producto por nombre y mostrar su información.
const buscarProducto = nombre => {
  const producto = inventario.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
  if (producto) {
    console.log(`\nProducto encontrado:\n- ${producto.nombre} / Precio: $${producto.precio} / Stock: ${producto.cantidad}`);
  } else {
    console.log('\nProducto no encontrado.');
  }
};

// Menú interactivo
const mostrarMenu = () => {
  console.log(`
1. Ver productos disponibles
2. Ver valor total del inventario
3. Buscar producto por nombre
4. Salir
`);
  rl.question('Selecciona una opción: ', opcion => {
    switch (opcion) {
      case '1':
        mostrarDisponibles();
        mostrarMenu();
        break;
      case '2':
        calcularValorTotal();
        mostrarMenu();
        break;
      case '3':
        rl.question('Ingresa el nombre del producto a buscar: ', nombre => {
          buscarProducto(nombre);
          mostrarMenu();
        });
        break;
      case '4':
        rl.close();
        break;
      default:
        console.log('Opción no existe');
        mostrarMenu();
    }
  });
};

mostrarMenu();