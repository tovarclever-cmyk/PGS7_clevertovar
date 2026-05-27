function evaluarEdad(edad) {
  if (edad >= 65) {
    console.log("Jubilado");
  } else if (edad >= 18) {
    console.log("Mayor de edad");
  } else {
    console.log("Menor de edad");
  }
}

// Puedes cambiar este número para probar diferentes edades
evaluarEdad(25); 
