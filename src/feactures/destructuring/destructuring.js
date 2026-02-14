// Objeto dado
const person = {
  name: 'Juan Carlos Valencia',
  age: 30,
  city: 'Cali',
  profession: 'Desarrollador'
};


// Función que usa destructuring
function mostrarDatos() {

    // Destructuring del objeto
    const { name, age, profession } = person;

    const resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        Nombre: ${name} <br>
        Edad: ${age} <br>
        Profesión: ${profession}
    `;
}
