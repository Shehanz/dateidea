export default class HeartParticles {

    constructor(container) {
        this.container = container;
        this.start();
    }

    createHeart() {
        const heart = document.createElement('div');

        heart.classList.add('heart');
        heart.innerHTML = '💖';

        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.fontSize = Math.random() * 20 + 15 + 'px';
        heart.style.animationDuration = Math.random() * 3 + 3 + 's';

        this.container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }

    start() {
        setInterval(() => {
            this.createHeart();
        }, 300);
    }
}