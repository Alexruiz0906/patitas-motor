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

module.exports = { catalogo, contarServicios, listarCatalogo, profundidad, pesos };
