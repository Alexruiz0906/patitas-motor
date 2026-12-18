// Funciones para las pruebas
let fallos = 0;

function revisar(descripcion, ok) {
    console.log(`${ok ? "OK   " : "FALLA"} ${descripcion}`);
    if (!ok) fallos++;
}

// Cuenta los nodos de verdad siguiendo las flechas
function contarNodos(lista) {
    let n = 0;
    let actual = lista.cabeza;
    while (actual !== null) {
        n++;
        actual = actual.siguiente;
    }
    return n;
}

// cabeza, cola y tamanio correctos según lo esperado
function estadoValido(lista, esperado) {
    const datos = lista.aArreglo();
    const igual = JSON.stringify(datos) === JSON.stringify(esperado);
    const cabezaOk = esperado.length === 0 ? lista.cabeza === null : lista.cabeza.dato === esperado[0];
    const colaOk = esperado.length === 0 ? lista.cola === null : lista.cola.dato === esperado[esperado.length - 1] && lista.cola.siguiente === null;
    const tamanioOk = lista.tamanio === esperado.length && contarNodos(lista) === esperado.length;
    return igual && cabezaOk && colaOk && tamanioOk;
}

function terminar() {
    console.log(fallos === 0 ? "\nTodas las pruebas OK" : `\n${fallos} prueba(s) fallaron`);
    process.exitCode = fallos === 0 ? 0 : 1;
}

module.exports = { revisar, contarNodos, estadoValido, terminar };
