document.addEventListener('DOMContentLoaded', () => {
    const imagePlaceholder = document.getElementById('imagePlaceholder');

    const img = document.createElement('img');
    img.src = 'images/Дизайн сайта.png';
    img.style.width = '100%';
    img.style.borderRadius = '8px';

    if (imagePlaceholder) {
        imagePlaceholder.appendChild(img);
    }
});