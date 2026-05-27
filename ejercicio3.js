function procesarPago(usuario, monto, metodoPago) {
  if (!usuario) {
    return "Usuario no existe";
  }

  if (!usuario.activo) {
    return "Usuario inactivo";
  }

  if (monto <= 0) {
    return "Monto inválido";
  }

  if (metodoPago === "tarjeta") {
    return "Pago con tarjeta procesado";
  }

  if (metodoPago === "efectivo") {
    return "Pago en efectivo procesado";
  }

  return "Método de pago no soportado";
}

// 1. Creamos un usuario de prueba
const miUsuario = {
  nombre: "Carlos",
  activo: true
};

// 2. Ejecutamos la función y guardamos el resultado
const resultado = procesarPago(miUsuario, 150, "tarjeta");

// 3. Lo mostramos en la terminal
console.log(resultado);
