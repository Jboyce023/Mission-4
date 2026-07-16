console.log("Connected");

document.getElementById("getLocation").addEventListener("click", getLocation);

function getLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(showPosition);

    } else {

        document.getElementById("location").textContent =
            "Geolocation is not supported by this browser.";
    }
}

function showPosition(position) {

    let latitude = position.coords.latitude;
    let longitude = position.coords.longitude;

    document.getElementById("location").textContent =
        "Latitude: " + latitude +
        " | Longitude: " + longitude;
}
