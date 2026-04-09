// js/script.js
document.addEventListener('DOMContentLoaded', () => {
    // Selección de Barbero
    const barberos = document.querySelectorAll('.barbero-option');
    barberos.forEach(b => {
        b.addEventListener('click', () => {
            barberos.forEach(el => el.classList.remove('selected'));
            b.classList.add('selected');
        });
    });

    // Selección de hora
    const slots = document.querySelectorAll('.time-slot');
    slots.forEach(s => {
        s.addEventListener('click', () => {
            slots.forEach(el => el.classList.remove('selected'));
            s.classList.add('selected');
        });
    });
});