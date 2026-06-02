const usernameInput = document.getElementById("username");
const ageInput = document.getElementById("age");
const cityInput = document.getElementById("city");
const printBtn = document.getElementById("printBtn");

function printUsername() {
    const username = usernameInput.value.trim();
    var age = ageInput.value.trim();
    var city = cityInput.value.trim();

    if (!username) {
        console.log("Please enter a username.");
        return;
    }

    if (!age) {
        console.log("Please enter age.");
        return;
    }

    if (!city) {
        console.log("Please enter city.");
        return;
    }

    console.log("Username:", username);
    console.log("Age:", age);
    console.log("City:", city);
}

printBtn.addEventListener("click", printUsername);
