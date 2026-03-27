function convertTemp() {
let temp = document.getElementById("tempInput").value;
let from = document.getElementById("fromUnit").value;
let to = document.getElementById("toUnit").value;
let result = document.getElementById("result");

// Validation
if (temp === "" || isNaN(temp)) {
result.innerText = "Please enter a valid number!";
return;
}

temp = parseFloat(temp);
let converted;

// Conversion logic
if (from === to) {
converted = temp;
}
else if (from === "C" && to === "F") {
converted = (temp * 9/5) + 32;
}
else if (from === "C" && to === "K") {
converted = temp + 273.15;
}
else if (from === "F" && to === "C") {
converted = (temp - 32) * 5/9;
}
else if (from === "F" && to === "K") {
converted = (temp - 32) * 5/9 + 273.15;
}
else if (from === "K" && to === "C") {
converted = temp - 273.15;
}
else if (from === "K" && to === "F") {
converted = (temp - 273.15) * 9/5 + 32;
}

result.innerText = "Result: " + converted.toFixed(2) + " " + to;
}
