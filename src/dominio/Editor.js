const Pila = require("../estructuras/Pila");
const ListaEnlazada = require("../estructuras/ListaEnlazada");

// Envuelve al RegistroClinico y guarda cada acción para poder deshacerla y rehacerla
class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    historial(mascota) {
        if (!this.registro.historiales.has(mascota)) {
            this.registro.historiales.set(mascota, new ListaEnlazada());
        }
        return this.registro.historiales.get(mascota);
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        this.pilaDeshacer.apilar({ tipo: "agregar", mascota, dato: atencion });
        this.pilaRehacer.vaciar(); // acción nueva: ya no se puede rehacer lo anterior
        return atencion;
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) return null;
        // guardo cuál dato estaba antes para poder devolverlo a su lugar
        let anterior = null;
        let encontrado = null;
        historial.recorrer((dato) => {
            if (encontrado !== null) return;
            if (condicion(dato)) encontrado = dato;
            else anterior = dato;
        });
        if (encontrado === null) return null;
        historial.eliminar((d) => d === encontrado);
        this.pilaDeshacer.apilar({ tipo: "eliminar", mascota, dato: encontrado, anterior });
        this.pilaRehacer.vaciar();
        return encontrado;
    }

    // revierte la última acción. Devuelve la acción o null si no hay nada.
    deshacer() {
        const accion = this.pilaDeshacer.desapilar();
        if (accion === null) return null;
        const historial = this.historial(accion.mascota);
        if (accion.tipo === "agregar") {
            historial.eliminar((d) => d === accion.dato);
        } else if (accion.anterior === null) {
            historial.agregarAlInicio(accion.dato);
        } else {
            historial.insertarDespuesDe((d) => d === accion.anterior, accion.dato);
        }
        this.pilaRehacer.apilar(accion);
        return accion;
    }

    // vuelve a aplicar lo último que se deshizo
    rehacer() {
        const accion = this.pilaRehacer.desapilar();
        if (accion === null) return null;
        const historial = this.historial(accion.mascota);
        if (accion.tipo === "agregar") historial.agregarAlFinal(accion.dato);
        else historial.eliminar((d) => d === accion.dato);
        this.pilaDeshacer.apilar(accion);
        return accion;
    }
}

module.exports = Editor;
