const { catalogo, contarServicios, listarCatalogo, profundidad } = require("../src/dominio/catalogo");
const { revisar, terminar } = require("./ayuda");

const lineas = (cat) => {
    const out = [];
    listarCatalogo(cat, 0, (l) => out.push(l));
    return out;
};

console.log("Catálogo:");
listarCatalogo(catalogo);
console.log();

revisar("contarServicios(catalogo) = 9", contarServicios(catalogo) === 9);
revisar("profundidad(catalogo) = 3", profundidad(catalogo) === 3);
const cirugias = catalogo.subcategorias.find((c) => c.nombre === "Cirugías");
revisar("contarServicios(Cirugías) = 3", contarServicios(cirugias) === 3);
revisar("categoría sin nada: 0 servicios y profundidad 1", contarServicios({ nombre: "X", servicios: [], subcategorias: [] }) === 0 && profundidad({ nombre: "X", servicios: [], subcategorias: [] }) === 1);
const l = lineas(catalogo);
revisar("la lista tiene 1 línea por categoría + 1 por servicio (7 + 9)", l.length === 16);
revisar("Gata aparece con 3 niveles de sangría", l.includes("      - Gata: $280.000"));

// agrego Oftalmología dentro de Especializada (en una copia, sin tocar el original)
const copia = structuredClone(catalogo);
const especializada = copia.subcategorias[0].subcategorias[0];
especializada.subcategorias.push({ nombre: "Oftalmología", servicios: [{ nombre: "Examen de ojos", precio: 95000 }], subcategorias: [] });
console.log("Con Oftalmología:");
listarCatalogo(copia);
console.log();
revisar("con Oftalmología: 10 servicios", contarServicios(copia) === 10);
revisar("con Oftalmología: profundidad 4", profundidad(copia) === 4);
revisar("con Oftalmología: aparece con su sangría", lineas(copia).includes("      Oftalmología") && lineas(copia).includes("        - Examen de ojos: $95.000"));
revisar("el catálogo original no cambió", contarServicios(catalogo) === 9);

terminar();
