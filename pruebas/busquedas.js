const c = require("../src/dominio/catalogo");
const { revisar, terminar } = require("./ayuda");
const { catalogo } = c;

// buscarServicio: primer nivel con servicios, el más profundo, inexistente
revisar('buscarServicio("Consulta general") → 60.000', c.buscarServicio(catalogo, "Consulta general")?.precio === 60000);
revisar('buscarServicio("Gata") → 280.000', c.buscarServicio(catalogo, "Gata")?.precio === 280000);
revisar('buscarServicio("Peluquería") → null', c.buscarServicio(catalogo, "Peluquería") === null);

// se detiene apenas lo encuentra: hay 7 categorías, buscar "Consulta general" solo visita Patitas y Consultas
let cont = { visitas: 0 };
c.buscarServicio(catalogo, "Consulta general", cont);
revisar(`buscar "Consulta general" visita 2 categorías (no las 7)`, cont.visitas === 2);
cont = { visitas: 0 };
c.buscarServicio(catalogo, "Peluquería", cont);
revisar("buscar algo que no existe visita las 7", cont.visitas === 7);

// rutas
const ruta = (n) => JSON.stringify(c.rutaDeServicio(catalogo, n));
revisar('ruta "Gata" = Patitas › Cirugías › Esterilización › Gata', ruta("Gata") === JSON.stringify(["Patitas", "Cirugías", "Esterilización", "Gata"]));
revisar('ruta "Rabia" = Patitas › Vacunas › Rabia', ruta("Rabia") === JSON.stringify(["Patitas", "Vacunas", "Rabia"]));
revisar('ruta "Cardiología" (más profundo)', ruta("Cardiología") === JSON.stringify(["Patitas", "Consultas", "Especializada", "Cardiología"]));
revisar('ruta "Peluquería" → null', c.rutaDeServicio(catalogo, "Peluquería") === null);

// paquetes
const cat = (n) => c.buscarCategoria(catalogo, n);
revisar("suma de Cirugías = 780.000", c.sumarServicios(cat("Cirugías")) === 780000);
revisar("paquete Cirugías = 702.000", c.precioPaquete(cat("Cirugías")) === 702000);
revisar("paquete Vacunas (primer nivel) = 117.000", c.precioPaquete(cat("Vacunas")) === 117000);
revisar("paquete Especializada (más profundo) = 216.000", c.precioPaquete(cat("Especializada")) === 216000);
revisar("paquete de categoría vacía = 0", c.precioPaquete({ nombre: "X", servicios: [], subcategorias: [] }) === 0);
revisar('categoría "Peluquería" no existe → null', cat("Peluquería") === null);

// rango
const enRango = c.serviciosEnRango(catalogo, 80000, 150000).map((s) => s.nombre);
console.log("  80.000 a 150.000:", enRango.join(", "));
revisar("serviciosEnRango(80.000, 150.000) → 5 servicios", enRango.length === 5 &&
    ["Consulta a domicilio", "Dermatología", "Cardiología", "Con anestesia", "Triple felina"].every((n) => enRango.includes(n)));
revisar("rango sin servicios → []", c.serviciosEnRango(catalogo, 1, 1000).length === 0);
revisar("rango solo en lo más profundo (300.000 a 400.000) → Perra", c.serviciosEnRango(catalogo, 300000, 400000).map((s) => s.nombre).join() === "Perra");

// el error del descuento repetido
function precioPaqueteMal(categoria) {
    let total = 0;
    for (const s of categoria.servicios) total += s.precio;
    for (const sub of categoria.subcategorias) total += precioPaqueteMal(sub);
    return total * 0.9; // descuento en cada llamada
}
console.log("  paquete Cirugías con el error:", Math.round(precioPaqueteMal(cat("Cirugías"))));
console.log("  paquete Patitas completo bien:", c.precioPaquete(catalogo), " con el error:", Math.round(precioPaqueteMal(catalogo)));

terminar();
