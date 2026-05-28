export default class ClipboardManager {

    static copy(text) {
        navigator.clipboard.writeText(text);
        alert('Date plan copied 😭💖');
    }

}