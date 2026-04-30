(() => {
    "use strict";

    const canvas = document.querySelector('#mainCanvas');
    const ctx = canvas.getContext('2d');
    const btnToggle = document.querySelector('#btn-toggle');
    const btnReset = document.querySelector('#btn-reset');
    const speedInput = document.querySelector('#speed');
    const statusText = document.querySelector('#status-text');

    let animationId = null;
    let isRunning = false;
    let posX = 50;
    let posY = canvas.height / 2;
    let radius = 25;

    const render = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.beginPath();
        ctx.arc(posX, posY, radius, 0, Math.PI * 2);
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent-color');
        ctx.fill();
        ctx.closePath();

        // 3. Actualizar estado
        let speed = parseInt(speedInput.value);
        posX += speed;

        // Resetear posición si sale del borde
        if (posX - radius > canvas.width) {
            posX = -radius;
        }

        // 4. Ciclo de renderizado sincronizado con el Refresh Rate[cite: 1]
        animationId = requestAnimationFrame(render);
    };

    const toggleAnimation = () => {
        isRunning = !isRunning;
        
        if (isRunning) {
            statusText.textContent = "Animando...";
            canvas.classList.add('canvas-active');
            render();
        } else {
            statusText.textContent = "Detenido";
            canvas.classList.remove('canvas-active');
            cancelAnimationFrame(animationId);
        }
    };

    const resetAnimation = () => {
        posX = 50;
        if (!isRunning) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.beginPath();
            ctx.arc(posX, posY, radius, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    btnToggle.addEventListener('click', toggleAnimation);
    btnReset.addEventListener('click', resetAnimation);

})();