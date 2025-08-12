const passwordInput = document.getElementById("password");
const powerPoint = document.getElementById("power-point");
const strengthPercent = document.getElementById("strength-percent");
const strengthLabel = document.getElementById("strength-label");

passwordInput.addEventListener("input", () => {
    const value = passwordInput.value;
    let strength = 0;

    if (value.length >= 8) strength += 25;
    if (/[A-Z]/.test(value)) strength += 25;
    if (/[0-9]/.test(value)) strength += 25;
    if (/[^A-Za-z0-9]/.test(value)) strength += 25;

    // Update percentage
    powerPoint.style.width = strength + "%";
    strengthPercent.textContent = strength + "%";

    // Change color + label
    if (strength < 50) {
        powerPoint.style.backgroundColor = "red";
        strengthLabel.textContent = "Weak";
    } else if (strength < 75) {
        powerPoint.style.backgroundColor = "orange";
        strengthLabel.textContent = "Medium";
    } else {
        powerPoint.style.backgroundColor = "green";
        strengthLabel.textContent = "Strong";
    }
});
