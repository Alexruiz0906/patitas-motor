const Nodo = require("./Nodo");

// Cola FIFO con nodos: se encola por el final y se desencola por el frente
class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    // O(1)
    encolar(dato) {
        const nuevo = new Nodo(dato);
        if (this.final === null) {
            this.frente = nuevo;
            this.final = nuevo;
        } else {
            this.final.siguiente = nuevo;
            this.final = nuevo;
        }
        this.cantidad++;
    }

    // O(1)
    desencolar() {
        if (this.frente === null) return null;
        const sale = this.frente;
        this.frente = sale.siguiente;
        if (this.frente === null) this.final = null; // quedó vacía
        sale.siguiente = null;
        this.cantidad--;
        return sale.dato;
    }

    // O(1)
    verFrente() {
        return this.frente === null ? null : this.frente.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
