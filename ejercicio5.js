function aplicarDescuento(precio, usuario, fecha) {
  const esUsuarioVIP       = usuario.tipo === "VIP";
  const esClienteAntiguo   = usuario.antiguedad > 12;
  const esDiaPromocion     = fecha.getMonth() === 6 && fecha.getDate() === 15;
  const esCompraGrandeRegular = precio > 100 && usuario.tipo === "regular";

  let descuento = 0;

  if (esUsuarioVIP) {
    descuento = 0.20;
  } else if (esClienteAntiguo) {
    descuento = 0.10;
  } else if (esDiaPromocion) {
    descuento = 0.15;
  } else if (esCompraGrandeRegular) {
    descuento = 0.05;
  }

  return precio * (1 - descuento);
} // <- Aquí agregamos la llave que faltaba cerrar

// 1. Creamos un usuario de prueba (tipo VIP)
const miUsuario = {
  tipo: "VIP",
  antiguedad: 5
};

// 2. Creamos la fecha actual de prueba
const miFecha = new Date();

// 3. Ejecutamos la función con un precio de 100 y guardamos el resultado
const precioFinal = aplicarDescuento(100, miUsuario, miFecha);

// 4. Lo mostramos en la terminal
console.log("El precio final con descuento es: " + precioFinal);
