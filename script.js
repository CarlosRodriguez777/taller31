const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// PASO 1: Códigos de región (Top, Bottom, Right, Left)
const INSIDE = 0; // 0000
const LEFT   = 1; // 0001
const RIGHT  = 2; // 0010
const BOTTOM = 4; // 0100
const TOP    = 8; // 1000

// Datos de los 5 casos (Escenas)
const casos = [
    { x1: 10, y1: 5,   x2: 10, y2: 90 },  // Caso 1
    { x1: 20, y1: 380, x2: 200, y2: 300 }, // Caso 2
    { x1: 100, y1: 100, x2: 300, y2: 300 }, // Caso 3
    { x1: 380, y1: 50,  x2: 450, y2: 10 },  // Caso 4
    { x1: 50,  y1: 200, x2: 400, y2: 200 }  // Caso 5
];

let indice = 0;
