console.log("Connected");

document.getElementById("login").addEventListener("click", function(event) {

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
        event.preventDefault();
        alert("Type any characters in the Email and Password fields");
        errorMessage.textContent = "Please enter any characters :)";
    }
});