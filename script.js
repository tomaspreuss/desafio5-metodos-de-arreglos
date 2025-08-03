const tareas = [
  { descripcion: "alimentar a las gatas", completada: false },
  { descripcion: "estudiar JavaScript", completada: true },
  { descripcion: "estudiar trompeta", completada: false },
];

const input = document.getElementById("nuevaTarea");
const boton = document.getElementById("agregarTarea");
const lista = document.getElementById("listaTareas");
const total = document.getElementById("totalTareas");
const completadas = document.getElementById("tareasCompletadas");

function renderTareas() {
  lista.innerHTML = "";

  tareas.forEach((tarea, index) => {
    const li = document.createElement("li");

    const label = document.createElement("label");
    label.style.flex = "1";
    label.style.display = "flex";
    label.style.alignItems = "center";
    label.style.gap = "0.5rem";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.title = "Marcar como completada";
    checkbox.type = "checkbox";
    checkbox.checked = tarea.completada;
    checkbox.addEventListener("change", () => {
      tarea.completada = checkbox.checked;
      renderTareas();
    });

    const texto = document.createElement("span");
    texto.textContent = tarea.descripcion;
    if (tarea.completada) {
    texto.style.textDecoration = "line-through";
    texto.style.color = "green"; 
}
    label.appendChild(checkbox);
    label.appendChild(texto);

  
    const btnEliminar = document.createElement("button");
    btnEliminar.innerHTML = '<i class="fas fa-trash"></i>';
    btnEliminar.classList.add("btn-eliminar");
    btnEliminar.addEventListener("click", () => {
      tareas.splice(index, 1);
      renderTareas();
    });

    li.appendChild(label);
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });

  total.textContent = tareas.length;
  completadas.textContent = tareas.filter((t) => t.completada).length;
}

boton.addEventListener("click", () => {
  const textoTarea = input.value.trim();
  if (textoTarea !== "") {
    tareas.push({ descripcion: textoTarea, completada: false });
    input.value = "";
    renderTareas();
  }
});

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    boton.click();
  }
});

renderTareas();
