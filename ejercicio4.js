function obtenerTipoUsuario(rol) {
  switch (rol) {
    case "admin":
      return "Acceso total al sistema";
    case "editor":
      return "Puede editar contenidos";
    case "lector":
      return "Solo puede leer";
    case "invitado":
      return "Acceso limitado";
    case "superadmin":
      return "Acceso a todas las funcionalidades";
    default:
      return "Rol no reconocido";
  }
}

// Ejecutamos la función con un rol de prueba y guardamos el resultado
const permiso = obtenerTipoUsuario("admin");

// Lo mostramos en la terminal
console.log(permiso);
