document.addEventListener("DOMContentLoaded", function () {

  const formulario = document.getElementById("formularioLogin");

  formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    const usuario = document.getElementById("usuario").value.trim();
    const contrasena = document.getElementById("contrasena").value.trim();

    const usuarioGuardado = localStorage.getItem("usuario") || "admin";
    const contrasenaGuardada = localStorage.getItem("contrasena") || "202020";

    if (usuario === usuarioGuardado && contrasena === contrasenaGuardada) {
      alert("✅ Inicio de sesión exitoso");
      window.location.href = "index.html";
    } else {
      alert("❌ Usuario o contraseña incorrectos");
    }
  });

});