alert("Holap, bienvenido a la mejor receta de Red Velvet que vas a ver en tu vida.");

function toggleModoInclusivo() {
  document.body.classList.toggle("modo-inclusivo");
  const boton = document.getElementById("btn-inclusivo");
  if (document.body.classList.contains("modo-inclusivo")) {
    boton.textContent = "Modo Normal";
  } else {
    boton.textContent = "Modo Oscuro";
  }
}

function mostrarDatosCreador() {
  alert("Creador del sitio: De la Cruz Valentina (@valenpocita)\nProyecto: Red Velvet Cake - Programacion Web");
}
