

function plusNumber() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    let result = Number(a) + Number(b);
    document.getElementById("result").textContent = "Result: " + result;
}

function minusNumber() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    let result = Number(a) - Number(b);
    document.getElementById("result").textContent = "Result: " + result;
}

function multiplyNumber() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    let result = Number(a) * Number(b);
    document.getElementById("result").textContent = "Result: " + result;
}

function divideNumber() {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    if (b == 0) {
        document.getElementById("result").textContent = "Result: Cannot divide by zero";
    } else {
        let result = Number(a) / Number(b);
        document.getElementById("result").textContent = "Result: " + result;
    }
}


