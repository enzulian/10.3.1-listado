// Referencias a los elementos del DOM
const input = document.getElementById("item"); // input de texto
const btnAgregar = document.getElementById("agregar"); // botón agregar
const btnLimpiar = document.getElementById("limpiar"); // botón limpiar
const contenedor = document.getElementById("contenedor"); // contenedor de la lista

// Función para guardar ítems en localStorage
function guardarItems(items) { // convierte a JSON y guarda
  localStorage.setItem("items", JSON.stringify(items)); 
}

// Función para obtener los ítems guardados en localStorage
function obtenerItems() { // si no hay nada, devuelve array vacío
  return JSON.parse(localStorage.getItem("items")) || [];
}

// Función para mostrar los ítems en la lista
function mostrarItems() {
  contenedor.innerHTML = ""; // limpiamos lista
  const items = obtenerItems(); // obtenemos ítems

  // Creamos un elemento <li> por cada ítem y lo agregamos al contenedor

  items.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = item;
    contenedor.appendChild(li);
  });
}

// Evento para agregar ítem
btnAgregar.addEventListener("click", () => {
  const valor = input.value.trim();

  if (valor !== "") {
    const items = obtenerItems();
    items.push(valor); // agregamos el nuevo ítem
    guardarItems(items); // lo guardamos en localStorage
    mostrarItems(); // actualizamos la vista
    input.value = ""; // limpiamos el input
  }
});

// Evento para limpiar lista
btnLimpiar.addEventListener("click", () => {
  localStorage.removeItem("items"); // borramos almacenamiento
  mostrarItems(); // actualizamos vista (queda vacía)
});

// Cuando carga la página, mostramos los ítems existentes
document.addEventListener("DOMContentLoaded", mostrarItems);