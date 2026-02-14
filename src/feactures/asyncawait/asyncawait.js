// Función que retorna una promesa que resuelve después de 2 segundos
function obtenerDoble(numero) {
    return new Promise((resolve, reject) => {

        if (isNaN(numero)) {
            reject("Debe ingresar un número válido");
            return;
        }

        setTimeout(() => {
            resolve(numero * 2);
        }, 2000);
    });
}


// Función async que usa await
async function calcularDoble() {

    const numeroInput = document.getElementById("numeroInput").value;
    const resultado = document.getElementById("resultado");

    resultado.textContent = "Calculando... ⏳";

    try {
        const numero = parseFloat(numeroInput);

        const doble = await obtenerDoble(numero);

        resultado.textContent = "El doble es: " + doble;
        resultado.style.color = "green";

    } catch (error) {
        resultado.textContent = error;
        resultado.style.color = "red";
    }
}
