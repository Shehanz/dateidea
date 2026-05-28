export default class ScreenManager {

    constructor() {
        this.currentScreen = 1;
    }

    show(screenNumber) {

        document
            .querySelectorAll('.screen')
            .forEach(screen => {
                screen.classList.add('hidden');
            });

        document
            .getElementById(`screen${screenNumber}`)
            .classList.remove('hidden');

        this.currentScreen = screenNumber;
    }
}