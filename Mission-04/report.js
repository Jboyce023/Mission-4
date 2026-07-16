console.log("Connected");

let description = document.getElementById("description");
let charCount = document.getElementById("charCount");

description.addEventListener("input", function() {
    charCount.textContent = description.value.length;
});