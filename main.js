function computeHeat() {

    let temp = document.getElementById("temp").value;
    let humidity = document.getElementById("humidity").value;

    if (temp === "" || humidity === "") {
        alert("Please enter both values!");
        return;
    }

    temp = parseFloat(temp);
    humidity = parseFloat(humidity);

  
    let heatIndex = temp + (0.33 * humidity) - 4;

    let category;

   
    if (heatIndex <= 27) {
        category = 1;
    } else if (heatIndex <= 32) {
        category = 2;
    } else if (heatIndex <= 37) {
        category = 3;
    } else if (heatIndex <= 41) {
        category = 4;
    } else {
        category = 5;
    }

    let status = "";

   
    switch (category) {
        case 1:
            status = "Comfortable / Cool";
            break;
        case 2:
            status = "Warm";
            break;
        case 3:
            status = "Hot";
            break;
        case 4:
            status = "Very Hot / Caution";
            break;
        case 5:
            status = "Extreme Heat / Danger";
            break;
        default:
            status = "Unknown";
    }


    window.alert(
        "Heat Index: " + heatIndex.toFixed(2) + "°C\n" +
        "Status: " + status
    );
}