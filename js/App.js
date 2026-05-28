import ScreenManager from './ScreenManager.js';
import EscapeButton from './EscapeButton.js';
import HeartParticles from './HeartParticles.js';
import ChoiceSelector from './ChoiceSelector.js';
import ClipboardManager from './ClipboardManager.js';

class DateInviteApp {

    constructor() {

        this.screenManager = new ScreenManager();

        this.escapeButton = new EscapeButton(
            document.getElementById('noBtn')
        );

        this.heartParticles = new HeartParticles(
            document.getElementById('hearts')
        );

        this.choiceSelector = new ChoiceSelector();

        this.initializeEvents();
    }

    initializeEvents() {

        document
            .getElementById('yesBtn')
            .addEventListener('click', () => {
                this.screenManager.show(2);
            });

        document
            .querySelectorAll('.next-btn')[0]
            .addEventListener('click', () => {
                this.screenManager.show(3);
            });

        document
            .querySelectorAll('.next-btn')[0]
            .addEventListener('click', () => {
                this.screenManager.show(3);
            });

        document
            .querySelectorAll('.next-btn')[1]
            .addEventListener('click', () => {
                this.screenManager.show(4);
            });

        document
            .getElementById('copyBtn')
            .addEventListener('click', () => {

                ClipboardManager.copy(
                    'ITS A DATE ❤️\nSaturday • 7PM • Cafe ✨'
                );

            });
    }
}

new DateInviteApp();