function showLetter() {
    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    document.getElementById("result").innerHTML =
    "Happy Birthday " + name + " 🎂";

    document.getElementById("letter").innerHTML = message;
    let photo = document.getElementById("photo").files[0];

if (photo) {
    document.getElementById("previewPhoto").src = URL.createObjectURL(photo);
}
let music = document.getElementById("music").files[0];

if (music) {
    document.getElementById("previewMusic").src = URL.createObjectURL(music);
}
}
function openLetter() {
    document.getElementById("envelope").style.display = "none";
    document.getElementById("letterBox").style.display = "block";

    createConfetti();
}