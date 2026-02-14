// Función que crea la Promesa
function verificarCadena(cadena) {
    return new Promise((resolve, reject) => {

        if (!cadena || cadena.length === 0) {
            reject("Debe ingresar una cadena válida");
            return;
        }

        // Obtener último carácter
        const ultimoCaracter = cadena.charAt(cadena.length - 1);

        // Vocales en mayúscula y minúscula
        const vocales = "aeiouAEIOU";

        if (vocales.includes(ultimoCaracter)) {
            resolve("La cadena termina en la vocal: " + ultimoCaracter);
        } else {
            reject("El caracter no es una vocal");
        }
    });
}


// Función que se ejecuta al hacer clic
function verificarVocal() {
    const cadena = document.getElementById("cadenaInput").value;
    const resultado = document.getElementById("resultado");

    verificarCadena(cadena)
        .then(respuesta => {
            resultado.textContent = respuesta;
            resultado.className = "exito";
        })
        .catch(error => {
            resultado.textContent = error;
            resultado.className = "error";
        });
}
