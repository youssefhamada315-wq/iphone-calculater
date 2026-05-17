let currentExpression = "";

// Display screen
function updateDisplay() {
    document.getElementById("result").value =
        currentExpression || "0";
}

// Add number
function appendNumber(number) {
    currentExpression += number;
    updateDisplay();
}

// Add operator
function appendOperator(operator) {
    if (currentExpression === "") return;

    const lastChar =
        currentExpression[currentExpression.length - 1];

    // Prevent double operators
    if (
        lastChar === "+" ||
        lastChar === "-" ||
        lastChar === "*" ||
        lastChar === "/"
    ) {
        currentExpression =
            currentExpression.slice(0, -1);
    }

    currentExpression += operator;
    updateDisplay();
}

// Calculate
function calculateResult() {
    try {
        currentExpression =
            eval(currentExpression).toString();
        updateDisplay();
    } catch {
        document.getElementById("result").value = "Error";
        currentExpression = "";
    }
}

// Clear
function clearResult() {
    currentExpression = "";
    updateDisplay();
}

// Positive / Negative
function toggleSign() {
    if (currentExpression === "") return;

    currentExpression =
        (parseFloat(currentExpression) * -1).toString();
    updateDisplay();
}

// Percent
function appendPercent() {
    if (currentExpression === "") return;

    currentExpression =
        (parseFloat(currentExpression) / 100).toString();
    updateDisplay();
}
