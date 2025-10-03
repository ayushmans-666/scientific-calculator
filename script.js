const display = document.getElementById("display");

function appendValue(val) {
    display.value += val;
}

function clearDisplay() {
    display.value = "";
}

function calculateResult() {
    try {
        let expr = display.value;
        expr = expr.replace("^", "**");
        expr = expr.replace("√", "Math.sqrt");
        expr = expr.replace(/!/g, "factorial");
        display.value = eval(expr);
    } catch {
        display.value = "Error!";
    }
}

function factorial(n) {
    n = Number(n);
    if (n < 0) return "Error!";
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) result *= i;
    return result;
}

function factorialFunc() {
    try {
        let val = Number(display.value);
        display.value = factorial(val);
    } catch {
        display.value = "Error!";
    }
}

function applyFunction(fn) {
    try {
        let val = Number(display.value);
        let result;
        switch(fn) {
            case "sin":
                result = Math.sin(val * Math.PI / 180); break;
            case "cos":
                result = Math.cos(val * Math.PI / 180); break;
            case "tan":
                result = Math.tan(val * Math.PI / 180); break;
            case "log":
                result = Math.log10(val); break;
            case "ln":
                result = Math.log(val); break;
            case "exp":
                result = Math.exp(val); break;
            default:
                result = val;
        }
        display.value = result;
    } catch {
        display.value = "Error!";
    }
}
