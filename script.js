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
                firstNum = "";
            }
            else {
                firstNum += num.textContent;
            }
        }
        else {
            //check if user input zero first
            if (secondNum === "" && num.textContent === "0") {
                secondNum = "";
            }
            else {
                secondNum += num.textContent;
            }
        }
        input.value = firstNum + " " + operator + " " + secondNum;
        console.log(firstNum, operator, secondNum, result);
    });
});

operators.forEach((opr) => {
    opr.addEventListener('click', (event) => {

        //check if user input operator first
        if (firstNum === "") {
            operator = "";
        }
        else {
            if (secondNum === "" && result === 0) {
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
                    console.log(operate(operator, firstNum, secondNum), result);
                    input.value = operate(operator, firstNum, secondNum);
                    console.log(result);
                }
            }
            else if (secondNum !== "" && result === 0) {
                if (opr.textContent === "+") {
                    firstNum = String(operate(operator, firstNum, secondNum));
                    secondNum = "";
                    result = 0;
                    console.log(firstNum);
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
                    console.log(operate(operator, firstNum, secondNum), result);
                    input.value = operate(operator, firstNum, secondNum);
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