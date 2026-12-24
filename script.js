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
            //check if user input zero first
            if (firstNum === "" && num.textContent === "0") {
                firstNum = "0";
            }
            else {
                if (firstNum === "0" && num.textContent === "0") {
                    firstNum = "0";
                }
                else {
                    firstNum += num.textContent;
                }
                firstNum = "0";
            }
            else {
                if (firstNum === "0" && num.textContent === "0") {
                    firstNum = "0";
                }
                else {
                    firstNum += num.textContent;
                }
            }
        }
        else {
            //check if user input zero first
            if (secondNum === "" && num.textContent === "0") {
                secondNum = "0";
                secondNum = "0";
            }
            else {
                secondNum += num.textContent;
            }
        }
        input.value = firstNum + operator + secondNum;
        input.value = firstNum + operator + secondNum;
        console.log(firstNum, operator, secondNum, result);
    });
});

operators.forEach((opr) => {
    opr.addEventListener('click', (event) => {

        //check if user input operator first
        if (firstNum === "") {
            input.style.color = "red";
            input.value = "Invalid Input";
            setTimeout(() => {
                input.style.color = "";
                input.value = "0";
            }, 1000);
        }
        else {
            if (secondNum === "" && result === 0) {
                if (opr.textContent === "+" ||
                    opr.textContent === "-" ||
                    opr.textContent === "÷" ||
                    opr.textContent === "×") {
                if (opr.textContent === "+" ||
                    opr.textContent === "-" ||
                    opr.textContent === "÷" ||
                    opr.textContent === "×") {
                    operator = opr.textContent;
                    input.value += operator;
                }
                else {
                else {
                    console.log(operate(operator, firstNum, secondNum), result);
                    input.value = operate(operator, firstNum, secondNum);
                    operator = "";
                    firstNum = "";
                    secondNum = "";
                    result = 0;
                    operator = "";
                    firstNum = "";
                    secondNum = "";
                    result = 0;
                    console.log(result);
                }
            }
            else if (secondNum !== "" && result === 0) {
                if (opr.textContent === "+" ||
                    opr.textContent === "-" ||
                    opr.textContent === "÷" ||
                    opr.textContent === "×") {
                if (opr.textContent === "+" ||
                    opr.textContent === "-" ||
                    opr.textContent === "÷" ||
                    opr.textContent === "×") {
                    firstNum = String(operate(operator, firstNum, secondNum));
                    secondNum = "";
                    result = 0;
                    console.log(firstNum);
                    operator = opr.textContent;
                    input.value = firstNum + operator;
                    input.value = firstNum + operator;
                }
                else {
                else {
                    console.log(operate(operator, firstNum, secondNum), result);
                    input.value = operate(operator, firstNum, secondNum);
                    operator = "";
                    firstNum = "";
                    secondNum = "";
                    operator = "";
                    firstNum = "";
                    secondNum = "";
                    result = 0;
                }
            }
            console.log(operator);
        }
    })
})

buttons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
        if (btn.textContent === "C") {
            firstNum = "";
            secondNum = "";
            operator = "";
            result = 0;
            input.value = "0";
        }
        else if (btn.id === "backspace"){
            input.value = input.value.slice(0 , -1);
        }
        else if (btn.id === "backspace"){
            input.value = input.value.slice(0 , -1);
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
    else {
        result = 0;
    }
    else {
        result = 0;
    }

    return result;
}