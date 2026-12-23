document.getElementById('currentYear').textContent = new Date().getFullYear();

const ticket = document.getElementById('ticket');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (ticket && canHover && !reduceMotion) {
    const maxTilt = 5;

    ticket.addEventListener('mousemove', (e) => {
        const rect = ticket.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const tiltX = (px - 0.5) * maxTilt * 2;
        const tiltY = (0.5 - py) * maxTilt * 2;
        ticket.style.setProperty('--tilt-x', tiltX.toFixed(2) + 'deg');
        ticket.style.setProperty('--tilt-y', tiltY.toFixed(2) + 'deg');
    });

    ticket.addEventListener('mouseleave', () => {
        ticket.style.setProperty('--tilt-x', '0deg');
        ticket.style.setProperty('--tilt-y', '0deg');
    });
}
