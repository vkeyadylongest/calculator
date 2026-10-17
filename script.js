function calculate() {
    const num1 = parseFloat(document.getElementById('num1').value);
    const num2 = parseFloat(document.getElementById('num2').value);
    const operator = document.getElementById('operator').value;
    const resultDiv = document.getElementById('result');

    if (isNaN(num1) || isNaN(num2)) {
        resultDiv.innerText = "Please enter valid numbers";
        return;
    }

    let result;

    if (operator === '+') {
        result = num1 + num2;
    } else if (operator === '-') {
        result = num1 - num2;
    } else if (operator === '*') {
        result = num1 * num2;
    } else if (operator === '/') {
        if (num2 === 0) {
            resultDiv.innerText = "Error: Cannot divide by zero";
            return;
        }
        result = num1 / num2;
    } else if (operator === '%') {
        if (num2 === 0) {
            resultDiv.innerText = "Error: Cannot divide by zero";
            return;
        }
        result = num1 % num2;
    } else {
        resultDiv.innerText = "Invalid operator";
        return;
    }

    resultDiv.innerText = `Result: ${result}`;
}