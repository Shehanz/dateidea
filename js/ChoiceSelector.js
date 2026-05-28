export default class ChoiceSelector {

    constructor() {
        this.init();
    }

    init() {

        document
            .querySelectorAll('.choices')
            .forEach(group => {

                const choices = group.querySelectorAll('.choice');

                choices.forEach(choice => {

                    choice.addEventListener('click', () => {

                        choices.forEach(c => {
                            c.classList.remove('selected');
                        });

                        choice.classList.add('selected');
                    });
                });
            });
    }
}