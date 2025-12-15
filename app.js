const textarea = document.getElementById("text");
const used = document.getElementById("used");
const left = document.getElementById("left");

const MAX_LENGTH = 20;

textarea.addEventListener("input", () => {
    let length = textarea.value.length;

    if (length > MAX_LENGTH) {
        textarea.value = textarea.value.slice(0, MAX_LENGTH);
        length = MAX_LENGTH;
    }

    used.textContent = length;
    left.textContent = MAX_LENGTH - length;
});