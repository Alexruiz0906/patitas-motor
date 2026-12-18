// Crea un RegistroClinico con las atenciones de datos.js
const RegistroClinico = require("../dominio/RegistroClinico");
const atenciones = require("./atenciones");

function cargarRegistro() {
    const registro = new RegistroClinico();
    for (const { mascota, especie, ...atencion } of atenciones) {
        registro.registrarAtencion(mascota, atencion);
    }
    return registro;
}

module.exports = cargarRegistro;
