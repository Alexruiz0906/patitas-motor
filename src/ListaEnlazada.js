const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    // O(1): uso la referencia a la cola, no recorro
    agregarAlFinal(dato) {
        const nuevo = new Nodo(dato);
        if (this.cabeza === null) {
            this.cabeza = nuevo;
            this.cola = nuevo;
        } else {
            this.cola.siguiente = nuevo;
            this.cola = nuevo;
        }
        this.tamanio++;
    }

    // O(1)
    agregarAlInicio(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.cabeza;
        this.cabeza = nuevo;
        if (this.cola === null) this.cola = nuevo;
        this.tamanio++;
    }

    // O(n)
    recorrer(callback) {
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    // O(n)
    aArreglo() {
        const datos = [];
        this.recorrer((dato) => datos.push(dato));
        return datos;
    }

    // O(n): primer dato que cumple la condición, o null
    buscar(condicion) {
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) return actual.dato;
            actual = actual.siguiente;
        }
        return null;
    }

    // O(n): como buscar, pero se queda con el último que cumple (recorre toda la lista)
    buscarUltimo(condicion) {
        let encontrado = null;
        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) encontrado = actual.dato;
            actual = actual.siguiente;
        }
        return encontrado;
    }

    // O(n) por la búsqueda. Devuelve true si insertó.
    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;
        while (actual !== null && !condicion(actual.dato)) {
            actual = actual.siguiente;
        }
        if (actual === null) return false;
        const nuevo = new Nodo(dato);
        nuevo.siguiente = actual.siguiente;
        actual.siguiente = nuevo;
        if (actual === this.cola) this.cola = nuevo;
        this.tamanio++;
        return true;
    }

    // O(n): elimina el primer nodo que cumple y devuelve su dato, o null
    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null && !condicion(actual.dato)) {
            anterior = actual;
            actual = actual.siguiente;
        }
        if (actual === null) return null; // vacía o no existe

        if (anterior === null) {
            this.cabeza = actual.siguiente; // era la cabeza
        } else {
            anterior.siguiente = actual.siguiente;
        }
        if (actual === this.cola) this.cola = anterior; // era la cola
        actual.siguiente = null;
        this.tamanio--;
        return actual.dato;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;
