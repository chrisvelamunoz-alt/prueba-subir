// Ejercicio 2: Calcular descuento

const precioOriginal = 150; 
// Guardo el precio inicial del producto

const descuento = 20; 
// Guardo el porcentaje de descuento

const montoDescuento = (precioOriginal * descuento) / 100; 
// Calculo cuánto se va a descontar usando la fórmula del porcentaje

const precioFinal = precioOriginal - montoDescuento; 
// Resto el descuento al precio original para obtener el precio final

console.log(`Precio original: $${precioOriginal}`); 
// Muestro el precio original

console.log(`Descuento (${descuento}%): $${montoDescuento}`); 
// Muestro cuánto se descontó

console.log(`Precio final: $${precioFinal}`); 
// Muestro el precio final después del descuento