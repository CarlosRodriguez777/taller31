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

function procesarRecorte(x1, y1, x2, y2, xmin, ymin, xmax, ymax) {
    
    const obtenerCodigo = (x, y) => {
        let codigo = INSIDE;
        if (x < xmin) codigo |= LEFT;    
        else if (x > xmax) codigo |= RIGHT; 
        if (y < ymin) codigo |= BOTTOM;  
        else if (y > ymax) codigo |= TOP;    
        return codigo;
    };

    let cod1 = obtenerCodigo(x1, y1);
    let cod2 = obtenerCodigo(x2, y2);

    while (true) {
        if ((cod1 === 0) && (cod2 === 0)) {
            return { x1, y1, x2, y2 };
        } 
        else if ((cod1 & cod2) !== 0) {
            return null;
        } 
        
        else {
            let x, y;
            let codFuera = cod1 !== 0 ? cod1 : cod2;

            if (codFuera & TOP) {
                x = x1 + (x2 - x1) * (ymax - y1) / (y2 - y1);
                y = ymax;
            } else if (codFuera & BOTTOM) {
                x = x1 + (x2 - x1) * (ymin - y1) / (y2 - y1);
                y = ymin;
            } else if (codFuera & RIGHT) {
                y = y1 + (y2 - y1) * (xmax - x1) / (x2 - x1);
                x = xmax;
            } else if (codFuera & LEFT) {
                y = y1 + (y2 - y1) * (xmin - x1) / (x2 - x1);
                x = xmin;
            }

            if (codFuera === cod1) {
                x1 = x; y1 = y;
                cod1 = obtenerCodigo(x1, y1);
            } else {
                x2 = x; y2 = y;
                cod2 = obtenerCodigo(x2, y2);
            }
        }
    }
}

/**
 * FUNCIÓN tomada de otro taller y adaptada a este ejercicio.
 *
 */
function trazarLinea(x1, y1, x2, y2, color) {
    x1 = Math.round(x1);
    y1 = Math.round(y1);
    x2 = Math.round(x2);
    y2 = Math.round(y2);

    let dx = Math.abs(x2 - x1);
    let dy = Math.abs(y2 - y1);
    let sx = (x1 < x2) ? 1 : -1;
    let sy = (y1 < y2) ? 1 : -1;
    let err = dx - dy;

    ctx.fillStyle = color;

    while (true) {
        // Dibujamos un "punto" (un pixel de 1x1)
        ctx.fillRect(x1, y1, 1, 1); 

        if (x1 === x2 && y1 === y2) break;
        
        let e2 = 2 * err;
        if (e2 > -dy) {
            err -= dy;
            x1 += sx;
        }
        if (e2 < dx) {
            err += dx;
            y1 += sy;
        }
    }
}

function dibujarViewport() {
    xmin = parseFloat(document.getElementById('xmin').value);
    ymin = parseFloat(document.getElementById('ymin').value);
    xmax = parseFloat(document.getElementById('xmax').value);
    ymax = parseFloat(document.getElementById('ymax').value);

    trazarLinea(xmin, ymin, xmax, ymin, 'blue', 2); 
    trazarLinea(xmin, ymax, xmax, ymax, 'blue', 2); 
    trazarLinea(xmin, ymin, xmin, ymax, 'blue', 2); 
    trazarLinea(xmax, ymin, xmax, ymax, 'blue', 2); 
} 

function renderizar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dibujarViewport();
    const l = casos[indice];
    trazarLinea(l.x1, l.y1, l.x2, l.y2, '#e0e0e0');
    const lr = procesarRecorte(l.x1, l.y1, l.x2, l.y2, xmin, ymin, xmax, ymax);
    if (lr) trazarLinea(lr.x1, lr.y1, lr.x2, lr.y2, 'red');

    // Actualizar UI
    document.getElementById('txtOrg').innerText = `p1: (${l.x1}, ${l.y1}) p2: (${l.x2}, ${l.y2})`;
    document.getElementById('txtRec').innerText = lr ? 
        `pc1: (${Math.round(lr.x1)}, ${Math.round(lr.y1)}) pc2: (${Math.round(lr.x2)}, ${Math.round(lr.y2)})` : 
        "Línea fuera de la ventana";
}

// 5. EVENTOS DE LOS BOTONES (Esto es lo que faltaba conectar)
document.getElementById('btnActualizar').onclick = () => renderizar();
document.getElementById('btnPrimero').onclick = () => { indice = 0; renderizar(); };
document.getElementById('btnUltimo').onclick = () => { indice = casos.length - 1; renderizar(); };
document.getElementById('btnAnterior').onclick = () => { if (indice > 0) { indice--; renderizar(); } };
document.getElementById('btnSiguiente').onclick = () => { if (indice < casos.length - 1) { indice++; renderizar(); } };

// Inicio inicial
renderizar();