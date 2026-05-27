function clasificarNota(nota) {
  if (nota >= 18) {
    console.log("Excelente");
  } else if (nota >= 14) {
    console.log("Bueno");
  } else if (nota >= 11) {
    console.log("Regular");
  } else {
    console.log("Desaprobado");
  }
}

// Cambia este número para probar diferentes notas (ej. 15, 10, 19)
clasificarNota(15);
