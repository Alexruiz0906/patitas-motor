// Demostración del motor Patitas v1.0
const { catalogo, listarCatalogo, contarServicios, profundidad, buscarServicio, rutaDeServicio, precioPaquete, buscarCategoria, pesos } = require("./src/dominio/catalogo");
const Editor = require("./src/dominio/Editor");
const cargarRegistro = require("./src/datos/cargar");
const { mananaCompleta, imprimirAtencion, llamarConValidacion } = require("./src/simulacion");
const { imprimirHistoriales } = require("./src/reporte");

const titulo = (t) => console.log(`\n${"=".repeat(60)}\n  ${t}\n${"=".repeat(60)}`);

console.log("PATITAS · Motor v1.0 · Clínica veterinaria (Envigado)");

// 1
titulo("1. Catálogo de servicios");
listarCatalogo(catalogo);
console.log(`\nServicios: ${contarServicios(catalogo)} · Niveles: ${profundidad(catalogo)}`);

// 2
titulo("2. Mañana del sábado (urgencias primero)");
const registro = cargarRegistro();
const editor = new Editor(registro);
const correcciones = [];
const { atendidos, recepcion } = mananaCompleta(editor, (m) => correcciones.push(m));
imprimirAtencion(atendidos);
console.log("\nSe llama al siguiente con la sala vacía:");
llamarConValidacion(recepcion);

// 3
titulo("3. Correcciones con deshacer y rehacer");
correcciones.forEach((m) => console.log(m));
const max = registro.obtenerHistorial("Max");
console.log("\n  La recepcionista borra por error la atención de Max:");
editor.eliminar("Max", (a) => a.motivo === "Revisión de piel");
console.log(`    Max tiene ${max.obtenerTamanio()} atenciones`);
editor.deshacer();
console.log(`    deshacer → Max tiene ${max.obtenerTamanio()} (${max.buscar(() => true).motivo})`);
editor.rehacer();
console.log(`    rehacer  → Max tiene ${max.obtenerTamanio()} (se volvió a borrar)`);
editor.deshacer();
console.log(`    deshacer → Max tiene ${max.obtenerTamanio()} otra vez`);
console.log(`  Pila de deshacer: ${editor.pilaDeshacer.tamanio()} acciones · Pila de rehacer: ${editor.pilaRehacer.tamanio()}`);

// 4
titulo("4. Historiales finales");
imprimirHistoriales(registro);

// 5
titulo("5. Búsqueda de un servicio");
for (const nombre of ["Gata", "Peluquería"]) {
    const servicio = buscarServicio(catalogo, nombre);
    if (servicio === null) {
        console.log(`\n  "${nombre}": no está en el catálogo`);
        continue;
    }
    const ruta = rutaDeServicio(catalogo, nombre);
    const categoria = buscarCategoria(catalogo, ruta[1]);
    console.log(`\n  "${nombre}": ${pesos(servicio.precio)}`);
    console.log(`  Ruta: ${ruta.join(" › ")}`);
    console.log(`  Paquete completo de ${categoria.nombre} (10% de descuento): ${pesos(precioPaquete(categoria))}`);
}
console.log();
