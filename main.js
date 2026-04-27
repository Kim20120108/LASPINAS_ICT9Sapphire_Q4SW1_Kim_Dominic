function authenticate() {


    let username = document.getElementById("uname").value;
    let password = document.getElementById("pass").value;

    if (username === "janedoe" && password === "mynameisjanedoe123") {
        window.alert("Access granted! Welcome " + username);
    } 
    else {
        window.alert("Access denied! Incorrect username and/or password.");
    }
}

function clearFields() {
    document.getElementById("uname").value = "";
    document.getElementById("pass").value = "";
}