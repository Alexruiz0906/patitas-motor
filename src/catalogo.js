// Catálogo de servicios de Patitas. Cada categoría: nombre, servicios y subcategorías (con la misma forma)
const catalogo = {
    nombre: "Patitas", servicios: [], subcategorias: [
        { nombre: "Consultas", servicios: [
            { nombre: "Consulta general", precio: 60000 },
            { nombre: "Consulta a domicilio", precio: 90000 }],
        subcategorias: [
            { nombre: "Especializada", servicios: [
                { nombre: "Dermatología", precio: 110000 },
                { nombre: "Cardiología", precio: 130000 }], subcategorias: [] }] },
        { nombre: "Cirugías", servicios: [], subcategorias: [
            { nombre: "Esterilización", servicios: [
                { nombre: "Gata", precio: 280000 },
                { nombre: "Perra", precio: 350000 }], subcategorias: [] },
            { nombre: "Limpieza dental", servicios: [
                { nombre: "Con anestesia", precio: 150000 }], subcategorias: [] }] },
        { nombre: "Vacunas", servicios: [
            { nombre: "Rabia", precio: 45000 },
            { nombre: "Triple felina", precio: 85000 }], subcategorias: [] },
    ],
};

const pesos = (n) => "$" + n.toLocaleString("es-CO");

// servicios propios + los de cada subcategoría
function contarServicios(categoria) {
    let total = categoria.servicios.length;
    for (const sub of categoria.subcategorias) {
        total += contarServicios(sub);
    }
    return total;
}

// imprime la categoría, sus servicios y luego cada subcategoría un nivel más adentro
function listarCatalogo(categoria, nivel = 0, imprimir = console.log) {
    imprimir(`${"  ".repeat(nivel)}${categoria.nombre}`);
    for (const s of categoria.servicios) {
        imprimir(`${"  ".repeat(nivel + 1)}- ${s.nombre}: ${pesos(s.precio)}`);
    }
    for (const sub of categoria.subcategorias) {
        listarCatalogo(sub, nivel + 1, imprimir);
    }
}

// 1 (esta categoría) + la subcategoría más profunda
function profundidad(categoria) {
    let maxSub = 0;
    for (const sub of categoria.subcategorias) {
        maxSub = Math.max(maxSub, profundidad(sub));
    }
    return 1 + maxSub;
}

// Devuelve el servicio o null. Para apenas lo encuentra.
// contador es opcional, solo para comprobar en las pruebas cuántas categorías visitó.
function buscarServicio(categoria, nombre, contador = null) {
    if (contador) contador.visitas++;
    for (const s of categoria.servicios) {
        if (s.nombre === nombre) return s;
    }
    for (const sub of categoria.subcategorias) {
        const encontrado = buscarServicio(sub, nombre, contador);
        if (encontrado !== null) return encontrado; // no sigo buscando
    }
    return null;
}

// ["Patitas", "Cirugías", "Esterilización", "Gata"] o null
function rutaDeServicio(categoria, nombre) {
    for (const s of categoria.servicios) {
        if (s.nombre === nombre) return [categoria.nombre, s.nombre];
    }
    for (const sub of categoria.subcategorias) {
        const ruta = rutaDeServicio(sub, nombre);
        if (ruta !== null) return [categoria.nombre, ...ruta];
    }
    return null;
}

// suma recursiva de todos los servicios, sin descuento
function sumarServicios(categoria) {
    let total = 0;
    for (const s of categoria.servicios) total += s.precio;
    for (const sub of categoria.subcategorias) total += sumarServicios(sub);
    return total;
}

const DESCUENTO_PAQUETE = 0.1;

// el descuento se aplica una sola vez, sobre el total
function precioPaquete(categoria) {
    return Math.round(sumarServicios(categoria) * (1 - DESCUENTO_PAQUETE));
}

// servicios con precio entre min y max (incluidos), en cualquier nivel
function serviciosEnRango(categoria, min, max) {
    const encontrados = [];
    for (const s of categoria.servicios) {
        if (s.precio >= min && s.precio <= max) encontrados.push(s);
    }
    for (const sub of categoria.subcategorias) {
        encontrados.push(...serviciosEnRango(sub, min, max));
    }
    return encontrados;
}

// busca una categoría por nombre (para sacar el paquete de "Cirugías", etc.)
function buscarCategoria(categoria, nombre) {
    if (categoria.nombre === nombre) return categoria;
    for (const sub of categoria.subcategorias) {
        const encontrada = buscarCategoria(sub, nombre);
        if (encontrada !== null) return encontrada;
    }
    return null;
}

module.exports = {
    catalogo, contarServicios, listarCatalogo, profundidad, pesos,
    buscarServicio, rutaDeServicio, sumarServicios, precioPaquete, serviciosEnRango, buscarCategoria,
};
