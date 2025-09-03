const input = document.getElementById("item");           
const btnAgregar = document.getElementById("agregar");   
const btnLimpiar = document.getElementById("limpiar");   
const contenedor = document.getElementById("contenedor");

//// cargar la lista 
let lista = JSON.parse(localStorage.getItem("miLista")) || [];

////Para mostrar la lista ///
function mostrarLista() {
  contenedor.innerHTML = ""; 
  lista.forEach((item, index) => {
    contenedor.innerHTML += `
      <li class="list-group-item d-flex justify-content-between align-items-center">
        ${item}
        <button class="btn btn-sm btn-danger" onclick="eliminarItem(${index})">X</button>
      </li>
    `;
  });
}


btnAgregar.addEventListener("click", () => {
  const nuevoItem = input.value.trim(); 
   {
    lista.push(nuevoItem); 
    localStorage.setItem("miLista", JSON.stringify(lista)); 
    mostrarLista(); 
    input.value = ""; 
  }
});


///// para limpiar
btnLimpiar.addEventListener("click", () => {
    lista = []; 
    localStorage.removeItem("miLista"); 
    mostrarLista();
  });


mostrarLista();