const buttons = document.querySelectorAll(".calc-button");
const operators = document.querySelectorAll("#operator");
const numbers = document.querySelectorAll("#number");
const input = document.querySelector("#input_1");

let firstNum = "";
let secondNum = "";
let operator = "";
let result = 0;
let display = "";

numbers.forEach((num) => {
    num.addEventListener('click', (event) => {
        if (operator === "") {
            firstNum += num.textContent;
        }
        else {
            secondNum += num.textContent;
        }
        input.value = firstNum + " " + operator + " " + secondNum;
        console.log(firstNum, operator, secondNum);
    });
});

operators.forEach((opr) => {
    opr.addEventListener('click', (event) => {
        if (opr.textContent === "+") {
            operator = opr.textContent;
            input.value += operator;
        }
        else if (opr.textContent === "-") {
            operator = opr.textContent;
            input.value += operator;
        }
        else if (opr.textContent === "÷") {
            operator = opr.textContent;
            input.value += operator;
        }
        else if (opr.textContent === "×") {
            operator = opr.textContent;
            input.value += operator;
        }
        else if (opr.textContent === "=") {
            console.log(operate(operator, firstNum, secondNum));
            input.value = operate(operator, firstNum, secondNum);
        }
        console.log(operator);
    })
})

buttons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
        if (btn.textContent === "C") {
            location.reload();
        }
    })
})

function operate(operator, firstNum, secondNum) {
    if (operator === "+") {
        result = parseInt(firstNum) + parseInt(secondNum);
    }
    else if (operator === "-") {
        result = parseInt(firstNum) - parseInt(secondNum);
    }
    else if (operator === "÷") {
        result = parseInt(firstNum) / parseInt(secondNum);
    }
    else if (operator === "×") {
        result = parseInt(firstNum) * parseInt(secondNum);
    }

    return result;
}