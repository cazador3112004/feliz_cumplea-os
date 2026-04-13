// --- Lógica de Fuegos Artificiales (Canvas-Confetti) ---

const iniciarCelebracion = () => {
    const duracion = 15 * 1000; // 15 segundos de fuegos artificiales intensos
    const fin = Date.now() + duracion;

    // Configuración de los "disparos"
    const intervalo = setInterval(function() {
        const tiempoRestante = fin - Date.now();

        if (tiempoRestante <= 0) {
            return clearInterval(intervalo);
        }

        const cantidadParticulas = 50 * (tiempoRestante / duracion);

        // Disparo desde la izquierda
        confetti({
            particleCount: cantidadParticulas,
            spread: 70,
            origin: { x: 0, y: 0.6 },
            colors: ['#ff4757', '#ffda79', '#74b9ff'] // Colores románticos y alegres
        });

        // Disparo desde la derecha
        confetti({
            particleCount: cantidadParticulas,
            spread: 70,
            origin: { x: 1, y: 0.6 },
            colors: ['#ff4757', '#ffda79', '#74b9ff']
        });
    }, 250);

    // Un disparo extra central al inicio
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        scalar: 1.2
    });
};

// --- Control de Audio ---
const manejarAudio = () => {
    const audio = document.getElementById('audioFuegos');
    if (audio) {
        audio.volume = 0.5; // Volumen al 50% para que no la asuste
        audio.play().catch(error => {
            console.log("El navegador bloqueó el autoplay, esperando interacción.");
        });
    }
};

// --- Ejecución al cargar la página ---
window.onload = () => {
    iniciarCelebracion();
    manejarAudio();
};