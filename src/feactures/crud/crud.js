let usuarios = [];
let indiceEditar = null;

// Agregar o actualizar usuario
function agregarOActualizar() {
    const input = document.getElementById("nombreInput");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("El campo no puede estar vacío");
        return;
    }

    // Validar repetidos (excepto si estoy editando el mismo índice)
    const existe = usuarios.some((usuario, index) => 
        usuario.toLowerCase() === nombre.toLowerCase() && index !== indiceEditar
    );

    if (existe) {
        alert("Este nombre ya está registrado");
        return;
    }

    if (indiceEditar === null) {
        usuarios.push(nombre);
    } else {
        usuarios[indiceEditar] = nombre;
        indiceEditar = null;
    }

    input.value = "";
    mostrarUsuarios();
}


// Mostrar usuarios en tabla
function mostrarUsuarios() {
    const tabla = document.getElementById("tablaUsuarios");
    tabla.innerHTML = "";

    usuarios.forEach((usuario, index) => {
        tabla.innerHTML += `
            <tr>
                <td>${usuario}</td>
                <td>
                    <button class="edit" onclick="editarUsuario(${index})">Editar</button>
                    <button class="delete" onclick="eliminarUsuario(${index})">Eliminar</button>
                </td>
            </tr>
        `;
    });
}


// Editar usuario
function editarUsuario(index) {
    document.getElementById("nombreInput").value = usuarios[index];
    indiceEditar = index;
}


// Eliminar usuario individual
function eliminarUsuario(index) {
    if (confirm("¿Desea eliminar este usuario?")) {
        usuarios.splice(index, 1);
        mostrarUsuarios();
    }
}


// Borrar todos los registros
function borrarTodo() {
    if (usuarios.length === 0) {
        alert("No hay datos para borrar");
        return;
    }

    if (confirm("¿Está seguro de borrar todos los datos?")) {
        usuarios = [];
        mostrarUsuarios();
    }
}
