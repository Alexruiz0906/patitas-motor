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

    // ---------- versiones iterativas para comparar ----------

    // cuenta los nodos caminando (no usa this.tamanio)
    tamanioIterativo() {
        let n = 0;
        let actual = this.cabeza;
        while (actual !== null) {
            n++;
            actual = actual.siguiente;
        }
        return n;
    }

    costoTotal() {
        let total = 0;
        let actual = this.cabeza;
        while (actual !== null) {
            total += actual.dato.costo;
            actual = actual.siguiente;
        }
        return total;
    }

    // ---------- versiones recursivas ----------
    // una lista es un nodo seguido de otra lista más pequeña (la que empieza en nodo.siguiente)

    tamanioRecursivo() {
        const contar = (nodo) => (nodo === null ? 0 : 1 + contar(nodo.siguiente));
        return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        const sumar = (nodo) => (nodo === null ? 0 : nodo.dato.costo + sumar(nodo.siguiente));
        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        const buscarDesde = (nodo) => {
            if (nodo === null) return null;
            if (condicion(nodo.dato)) return nodo.dato;
            return buscarDesde(nodo.siguiente);
        };
        return buscarDesde(this.cabeza);
    }

    // primero baja hasta el final y escribe al volver: la pila de llamadas guarda los nodos pendientes
    imprimirAlReves(imprimir = console.log) {
        const desde = (nodo) => {
            if (nodo === null) return;
            desde(nodo.siguiente);
            imprimir(nodo.dato);
        };
        desde(this.cabeza);
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;
