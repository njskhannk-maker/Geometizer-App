function calculateCircle() {

    let radius = document.getElementById("radius").value;
    let result = document.getElementById("result");

    result.innerText = "";

    if (radius <= 0 || radius == "") {
        result.innerText = "Please enter valid radius!";
        result.style.color = "red";
    }
    else {
        let circumference = 2 * 3.14 * radius;
        let area = 3.14 * radius * radius;

        result.innerText = "Circumference: " + circumference + "\nArea: " + area;
    }

    document.getElementById("radius").value = "";
}