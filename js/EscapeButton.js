export default class EscapeButton {

    constructor(button) {
        this.button = button;
        this.init();
    }

    init() {
        this.button.addEventListener('mouseover', () => {
            this.move();
        });
    }

    move() {
        const maxX = window.innerWidth - 120;
        const maxY = window.innerHeight - 80;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        this.button.style.position = 'absolute';
        this.button.style.left = `${randomX}px`;
        this.button.style.top = `${randomY}px`;
    }
}