let vidas = 3;
let nivel = 1;
let nombre = "";

const content = document.getElementById("content");

inicio();

function inicio() {
    content.innerHTML = `
    <p>¿Cual es tu nombre?</p>
    <input id="nombreInput"/>
    <button onclick="guardarNombre()">Guardar</button>
    `;
}

function guardarNombre() {
    nombre = document.getElementById("nombreInput").value;
    mostrarEstado(`Hola ${nombre}, tienes ${vidas} vidas. Buena suerte`);
    renderNivel();
}

function mostrarEstado(estado) {
    content.innerHTML = `
        <div class="estado">
            <span>${nombre}</span>
            <span>Nivel ${nivel}</span>
            <span>${'❤ '.repeat(vidas).trim()}</span>
        </div>
        <p>${estado}</p>
    `;
}

function renderNivel() {
    if (vidas <= 0) {
        gameOver();
        return;
    }

    // Nivel 1 — El bosque
    if (nivel === 1) {
        content.innerHTML += `
        <p>¿Quieres entrar al bosque de los misterios misteriosos?</p>
        <button onclick="desicionBosque(true)">Sí</button>
        <button onclick="desicionBosque(false)">No</button>
        <img style="width: 100%" src="imgs/bosque.png">
        `;
    }

    // Nivel 2 — Los caminos
    else if (nivel === 2) {
        content.innerHTML = `
        <div class="estado">
            <span>${nombre}</span>
            <span>Nivel ${nivel}</span>
            <span>${'❤ '.repeat(vidas).trim()}</span>
        </div>
        <p>Te encuentras con 2 caminos, ¿cuál tomarías?</p>
        <button onclick="camino('izquierda')">Izquierda</button>
        <button onclick="camino('derecha')">Derecha</button>
        <img style="width: 100%" src="imgs/caminos2.png">
        `;
    }

    // Nivel 3 — El capiballo
    else if (nivel === 3) {
        content.innerHTML = `
        <div class="estado">
            <span>${nombre}</span>
            <span>Nivel ${nivel}</span>
            <span>${'❤ '.repeat(vidas).trim()}</span>
        </div>
        <p>Te vuelves a encontrar al capiballo. Parece furioso...</p>
        <button onclick="accion('luchar')">Luchar</button>
        <button onclick="accion('huir')">Patitas pa que las quiero</button>
        <img style="width: 100%" src="imgs/accion.png">
        `;
    }

    // Nivel 4 — La cueva
    else if (nivel === 4) {
        content.innerHTML = `
        <div class="estado">
            <span>${nombre}</span>
            <span>Nivel ${nivel}</span>
            <span>${'❤ '.repeat(vidas).trim()}</span>
        </div>
        <p>Más adelante encuentras una cueva oscura. En la entrada hay un anciano que te ofrece una antorcha... pero tiene un precio extraño.</p>
        <button onclick="cueva('antorcha')">Aceptar la antorcha</button>
        <button onclick="cueva('sombras')">Entrar sin luz</button>
        <button onclick="cueva('rodear')">Rodear la cueva</button>
        <img style="width: 100%" src="imgs/Cueva.jpg">
        `;
    }

    // Nivel 5 — El jefe final
    else if (nivel === 5) {
        content.innerHTML = `
        <div class="estado">
            <span>${nombre}</span>
            <span>Nivel ${nivel}</span>
            <span>${'❤ '.repeat(vidas).trim()}</span>
        </div>
        <p>Al final del camino aparece el <strong style="color: darkorange">Capiballo Supremo</strong>. Es enorme. Te mira fijamente. Esta es tu última batalla.</p>
        <button onclick="jefeFinal('magia')">Usar la magia del bosque</button>
        <button onclick="jefeFinal('fuerza')">Atacar con todo</button>
        <button onclick="jefeFinal('hablar')">Intentar hablar con él</button>
        <img style="width: 100%" src="imgs/jefe.png">
        `;
    }
}

// --- Lógica nivel 1 ---
function desicionBosque(entra) {
    if (entra) {
        nivel++;
        mostrarEstado(`Valiente decisión, ${nombre}. Te adentras en el bosque...`);
    } else {
        vidas--;
        mostrarEstado(`¡Oh no ${nombre}! Saliste del bosque. Tienes ${vidas} vidas restantes.`);
    }
    renderNivel();
}

// --- Lógica nivel 2 ---
function camino(direccion) {
    if (direccion === "izquierda") {
        vidas--;
        mostrarEstado(`Un capiballo mutante te atacó al doblar. Tienes ${vidas} vidas restantes.`);
    } else {
        nivel++;
        mostrarEstado(`Encontraste un tesoro escondido. ¡Sigue adelante, ${nombre}!`);
    }
    renderNivel();
}

// --- Lógica nivel 3 ---
function accion(act) {
    if (act === "luchar") {
        // El jugador lucha: depende de una elección
        content.innerHTML = `
        <div class="estado">
            <span>${nombre}</span>
            <span>Nivel ${nivel}</span>
            <span>${'❤ '.repeat(vidas).trim()}</span>
        </div>
        <p>El capiballo ruge y se lanza hacia ti. En el último momento ves dos opciones...</p>
        <button onclick="resolver('esquivar')">Esquivar y contraatacar</button>
        <button onclick="resolver('escudo')">Cubrirte con tu escudo</button>
        <img style="width: 100%" src="imgs/accion.png">
        `;
    } else {
        vidas--;
        mostrarEstado(`Huiste del capiballo, pero te alcanzó una garra. Tienes ${vidas} vidas.`);
        renderNivel();
    }
}

function resolver(eleccion) {
    if (eleccion === "esquivar") {
        nivel++;
        mostrarEstado(`¡Brillante movimiento, ${nombre}! Derrotaste al capiballo y sigues adelante.`);
    } else {
        vidas--;
        mostrarEstado(`El golpe rompió tu escudo. Pasas de milagro. Tienes ${vidas} vidas.`);
        nivel++;
    }
    renderNivel();
}

// --- Lógica nivel 4 ---
function cueva(eleccion) {
    if (eleccion === "antorcha") {
        nivel++;
        mostrarEstado(`La antorcha ilumina un pasaje secreto. Avanzas rápido y sales al otro lado.`);
    } else if (eleccion === "sombras") {
        vidas--;
        mostrarEstado(`La oscuridad te confunde. Caes en una trampa. Tienes ${vidas} vidas.`);
        nivel++;
    } else {
        // Rodear: camino más largo pero seguro
        nivel++;
        mostrarEstado(`Rodeas la cueva. Tardas más, pero llegas sin un rasguño.`);
    }
    renderNivel();
}

// --- Lógica nivel 5 — Jefe final ---
function jefeFinal(eleccion) {
    if (eleccion === "magia") {
        // Gana solo si tiene 2+ vidas (la magia requiere energía)
        if (vidas >= 2) {
            victoria("Canalizaste la magia del bosque y el Capiballo Supremo fue vencido. ¡Eres una leyenda!");
        } else {
            vidas--;
            mostrarEstado(`No tienes energía suficiente para la magia. El Capiballo te golpea. Tienes ${vidas} vidas.`);
            renderNivel();
        }
    } else if (eleccion === "fuerza") {
        // 50/50: si las vidas son impares gana, si son pares pierde una
        if (vidas % 2 !== 0) {
            victoria("¡Tu fuerza fue imparable! El Capiballo Supremo cayó de rodillas. ¡Ganaste!");
        } else {
            vidas--;
            mostrarEstado(`El Capiballo es más fuerte. Te derriba pero te levantas. Tienes ${vidas} vidas.`);
            renderNivel();
        }
    } else {
        // Hablar siempre funciona — final secreto
        victoria(`Le hablaste al Capiballo de tu aventura. Conmovido, se rindió sin pelear. ¡Final secreto desbloqueado, ${nombre}!`);
    }
}

// --- Pantallas finales ---
function victoria(mensaje) {
    content.innerHTML = `
    <div class="estado">
        <span>${nombre}</span>
        <span style="color: darkorange">¡VICTORIA!</span>
        <span>${'❤ '.repeat(vidas).trim()}</span>
    </div>
    <p style="color: darkorange; font-size: 1.1rem;">🏆 ${mensaje}</p>
    <p>Vidas restantes: ${vidas}</p>
    <button onclick="location.reload()">Jugar de nuevo</button>
    `;
}

function gameOver() {
    content.innerHTML = `
    <p style="color: #cc3300; font-size: 1.1rem;">💀 Game Over, ${nombre}.</p>
    <p>No te quedaron vidas. El bosque te venció esta vez...</p>
    <button onclick="location.reload()">Intentar de nuevo</button>
    `;
}