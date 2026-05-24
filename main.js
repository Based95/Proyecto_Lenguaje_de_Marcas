// Nos aseguramos de que todo el HTML se haya dibujado en la pantalla antes de ejecutar el JS.
// Si no pusiéramos esto, el código se ejecutaría antes de tiempo y daría error al buscar botones que aún no existen.
document.addEventListener("DOMContentLoaded", () => {
    
    // CONTROL DEL FORMULARIO DE CONTACTO
    
    // Capturamos el formulario, el texto donde daremos las gracias y el archivo de sonido que suena al enviarlo
    const formulario = document.getElementById("formulario-contacto");
    const mensajeExito = document.getElementById("mensaje-exito");
    const sonidoEnvio = new Audio('audio/mensajeEnviado.mp3');

    formulario.addEventListener("submit", (e) => {
        // Evitamos que la página se recargue sola (comportamiento por defecto de los formularios).
        // Así nos da tiempo a ejecutar la música y a enseñar el mensaje de éxito.
        e.preventDefault();
        
        // Intentamos reproducir el sonido. Ponemos el '.catch' porque si el usuario no ha hecho
        // clic en la web antes, el navegador podría bloquear el audio por políticas de privacidad.
        sonidoEnvio.play().catch(err => console.log("El navegador bloqueó el audio temporalmente:", err));
        
        // Vaciamos los cuadros de texto del formulario para dejarlo limpio
        formulario.reset();
        
        // Personalizamos el párrafo de éxito cambiándole el texto y el diseño sobre la marcha
        mensajeExito.textContent = "SOLICITUD RECIBIDA CORRECTAMENTE. GRACIAS.";
        mensajeExito.style.display = "block";
        mensajeExito.style.color = "#ffcc00";
        mensajeExito.style.marginTop = "1rem";
        mensajeExito.style.fontWeight = "bold";
        
        // Dejamos el mensaje en pantalla durante 5 segundos (5000 milisegundos) y luego lo volvemos a ocultar
        setTimeout(() => { 
            mensajeExito.style.display = "none"; 
        }, 5000);
    });

    // REPRODUCTOR DE MÚSICA DE FONDO
    
    const audioFondo = document.getElementById("musica-fondo");
    const btnAudio = document.getElementById("btn-audio");
    
    // Usamos una variable interruptor (booleana) para saber en todo momento si la música suena o no
    let reproduciendo = false;

    btnAudio.addEventListener("click", () => {
        if (!reproduciendo) {
            // Si está pausada, la activamos. El '.catch' evita que el JS rompa si el navegador protesta
            audioFondo.play().catch(err => console.log("Error al arrancar la música:", err));
            btnAudio.textContent = "⏸️ PAUSAR MUSIQUITA";
        } else {
            // Si estaba sonando, la pausamos
            audioFondo.pause();
            btnAudio.textContent = "🎵 ESCUCHAR MUSIQUITA";
        }
        // Invertimos el estado del interruptor (si era false pasa a true, y viceversa)
        reproduciendo = !reproduciendo;
    });

    // LÓGICA DE LA ANIMACIÓN DEL BICHO PATRULLERO
    
    const bicho = document.querySelector('.bicho-patrullero');
    
    // Comprobamos primero si el bicho existe en la página para que no dé errores en consolas
    if (bicho) {
        function iniciarPatrulla() {
            // usamos el GIF de caminar y reseteamos la animación de CSS
            bicho.src = 'img/bichoCaminando.gif';
            bicho.style.animation = 'none';
            
            // Obligamos al navegador a recalcular el diseño leyendo
            // una propiedad física como el alto. Si no hiciéramos esto, el navegador se saltaría el reset
            bicho.offsetHeight; 
            
            // Lanzamos la animación que lo mueve de izquierda a derecha durante 10 segundos
            bicho.style.animation = 'patrulla-movimiento 10s linear forwards';
            
            // Justo cuando termina de cruzar la pantalla (a los 10 segundos), cambiamos el sprite
            // al del bicho caído y esperamos 2 segundos en el sitio antes de reiniciar el ciclo entero
            setTimeout(() => {
                bicho.src = 'img/bichoCaido.png';
                setTimeout(iniciarPatrulla, 2000);
            }, 10000);
        }
        // Arrancamos el bucle de la patrulla por primera vez
        iniciarPatrulla();
    }

    // CONTROL DE PANTALLA COMPLETA NATIVA PARA EL JUEGO
    
    const btnFullscreen = document.getElementById("btn-fullscreen");
    const contenedorArcade = document.querySelector(".contenedor-arcade");

    if (btnFullscreen && contenedorArcade) {
        btnFullscreen.addEventListener("click", () => {
            // Solicitamos la pantalla completa para el DIV CONTENEDOR, no para el iframe.
            // Los navegadores modernos bloquean los iframes directos en grande por motivos de seguridad.
            if (contenedorArcade.requestFullscreen) {
                // Versión estándar para la mayoría de navegadores
                contenedorArcade.requestFullscreen().catch(err => {
                    // Captura el fallo si el navegador bloquea la pantalla completa por no estar ejecutando la web desde un servidor local.
                    alert("Para probar la pantalla completa, necesitas ejecutar la web con un servidor local (como Live Server en VS Code) debido a las restricciones de seguridad locales del navegador.");
                    console.log("Error Fullscreen:", err);
                });
            } else if (contenedorArcade.webkitRequestFullscreen) { 
                // Soporte específico para navegadores basados en Webkit antiguos y Safari
                contenedorArcade.webkitRequestFullscreen();
            } else if (contenedorArcade.mozRequestFullScreen) { 
                // Soporte específico para versiones antiguas de Mozilla Firefox
                contenedorArcade.mozRequestFullScreen();
            } else if (contenedorArcade.msRequestFullscreen) { 
                // Soporte específico para navegadores antiguos de Microsoft
                contenedorArcade.msRequestFullscreen();
            }
        });
    }

    // INTERRUPTOR ROTATIVO DE PALETAS DE COLORES DINÁMICAS (SKINS)
    
    const btnSkin = document.getElementById("btn-skin");
    const cuerpoPagina = document.body;
    
    // Mapeamos los nombres de los temas que declaramos arriba del todo en el CSS.
    // El string vacío "" quita todas las clases para que actúe el :root por defecto.
    const temas = ["", "tema-sunset", "tema-synth"];
    let temaActualIndex = 0;

    if (btnSkin) {
        btnSkin.addEventListener("click", () => {
            // Limpiamos la clase anterior para que no se pisen unas paletas con otras
            if (temas[temaActualIndex] !== "") {
                cuerpoPagina.classList.remove(temas[temaActualIndex]);
            }
            
            // Avanzamos al siguiente tema de la lista de forma circular (0 -> 1 -> 2 -> vuelve a 0)
            temaActualIndex = (temaActualIndex + 1) % temas.length;
            
            // Si el índice apunta a una paleta extendida de Color Hunt, la inyectamos en el DOM
            if (temas[temaActualIndex] !== "") {
                cuerpoPagina.classList.add(temas[temaActualIndex]);
            }
            
            console.log("Paleta activa modificada a:", temas[temaActualIndex] || "Retro Neón Original");
        });
    }
});