const Nodo = require("./Nodo");

// Pila LIFO con nodos: se apila y se desapila por el tope
class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    // O(1)
    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this.cantidad++;
    }

    // O(1)
    desapilar() {
        if (this.tope === null) return null;
        const sale = this.tope;
        this.tope = sale.siguiente;
        sale.siguiente = null;
        this.cantidad--;
        return sale.dato;
    }

    // O(1)
    verTope() {
        return this.tope === null ? null : this.tope.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }

    // para mostrar en las trazas, del tope hacia abajo. O(n)
    aArreglo() {
        const datos = [];
        let actual = this.tope;
        while (actual !== null) {
            datos.push(actual.dato);
            actual = actual.siguiente;
        }
        return datos;
    }

    vaciar() {
        this.tope = null;
        this.cantidad = 0;
    }
}

module.exports = Pila;
