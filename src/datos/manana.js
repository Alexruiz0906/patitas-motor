// Llegadas del sábado. horaLlegada en minutos desde las 8:00
const llegadas = [
    { mascota: "Toby", tipo: "general", motivo: "Control de vacunas", horaLlegada: 0 },
    { mascota: "Max", tipo: "general", motivo: "Revisión de piel", horaLlegada: 5 },
    { mascota: "Luna", tipo: "urgencia", motivo: "Intoxicación", horaLlegada: 10 },
    { mascota: "Simón", tipo: "general", motivo: "Corte de uñas", horaLlegada: 20 },
    { mascota: "Kira", tipo: "urgencia", motivo: "Herida en pata", horaLlegada: 25 },
    { mascota: "Nala", tipo: "general", motivo: "Desparasitación", horaLlegada: 40 },
    { mascota: "Rocky", tipo: "urgencia", motivo: "Dificultad para respirar", horaLlegada: 60 },
];

// Valor de cada servicio del sábado
const tarifas = {
    "Control de vacunas": 85000,
    "Revisión de piel": 110000,
    "Intoxicación": 150000,
    "Corte de uñas": 20000,
    "Herida en pata": 90000,
    "Desparasitación": 35000,
    "Dificultad para respirar": 130000,
};

module.exports = llegadas;
module.exports.tarifas = tarifas;
