const API = "http://localhost:3000/api/libros";

const form = document.getElementById("formLibro");
const lista = document.getElementById("listaLibros");
const total = document.getElementById("total");
const buscar = document.getElementById("buscar");

// Cargar libros
async function cargarLibros() {
    const res = await fetch(API);
    const data = await res.json();

    lista.innerHTML = "";
    total.textContent = data.length;

    data.forEach(libro => {
        const li = document.createElement("li");
        li.innerHTML = `
            <b>${libro.titulo}</b> - ${libro.autor} (${libro.estado})
            <button onclick="eliminarLibro('${libro._id}')">Eliminar</button>
        `;
        lista.appendChild(li);
    });
}

// Crear libro
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const libro = {
        titulo: titulo.value,
        autor: autor.value,
        estado: estado.value,
        calificacion: calificacion.value,
        comentario: comentario.value
    };

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(libro)
    });

    form.reset();
    cargarLibros();
});

// Eliminar libro
async function eliminarLibro(id) {
    if (!confirm("¿Seguro que quieres eliminar?")) return;

    await fetch(API + "/" + id, {
        method: "DELETE"
    });

    cargarLibros();
}

// Filtro
buscar.addEventListener("input", async () => {
    const res = await fetch(API);
    const data = await res.json();

    const filtrados = data.filter(libro =>
        libro.estado.toLowerCase().includes(buscar.value.toLowerCase())
    );

    lista.innerHTML = "";
    filtrados.forEach(libro => {
        const li = document.createElement("li");
        li.textContent = libro.titulo + " - " + libro.estado;
        lista.appendChild(li);
    });
});

cargarLibros();