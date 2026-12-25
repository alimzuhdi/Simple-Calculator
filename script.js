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
            if (firstNum === "" && (num.textContent === "0" || num.textContent === ".")) {
                firstNum = "0";
            }
            else {
                //check if input has zero and decimal separator in front
                if (firstNum === "0" && num.textContent !== ".") {
                    firstNum = num.textContent;
                }
                else {
                    //avoid user input multiple decimal separator
                    if (firstNum.includes(".") && num.textContent === "."){
                        firstNum.replace("." , ".");
                    }
                    else{
                        firstNum += num.textContent;
                    }
                }
            }
        }
        else {
            //check if user input zero first
            if (secondNum === "" && (num.textContent === "0" || num.textContent === ".")) {
                secondNum = "0";
            }
            else {
                //check if input has zero and decimal separator in front
                if (secondNum === "0" && num.textContent !== ".") {
                    secondNum = num.textContent;
                }
                else {
                    //avoid user input multiple decimal separator
                    if (secondNum.includes(".") && num.textContent === "."){
                        secondNum.replace("." , ".");
                    }
                    else{
                        secondNum += num.textContent;
                    }
                }
            }
        }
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
                input.value = "Enter value";
            }, 1000);
        }
        else {
            if (secondNum === "" && result === 0) {
                if (opr.textContent === "+" ||
                    opr.textContent === "-" ||
                    opr.textContent === "÷" ||
                    opr.textContent === "×") {

                    operator = opr.textContent;
                    input.value = firstNum + operator;
                }
                else {
                    console.log(operate(operator, firstNum, secondNum), result);
                    input.value = operate(operator, firstNum, secondNum);
                    operator = "";
                    firstNum = "";
                    secondNum = "";
                    result = 0;
                    console.log(result);
                }
            }
            //calculate first if user input operator after first pair
            else if (secondNum !== "" && result === 0) {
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
                }
                else {
                    console.log(operate(operator, firstNum, secondNum), result);
                    input.value = operate(operator, firstNum, secondNum);
                    operator = "";
                    firstNum = "";
                    secondNum = "";
                    result = 0;
                }
            }
            console.log(operator);
        }
    })
    opr.addEventListener('mouseenter', () => {
        if(opr.textContent === "="){
            opr.style.backgroundColor = "#14520b";
        }
    })
    opr.addEventListener('mouseleave', () => {
        if(opr.textContent === "="){
            opr.style.backgroundColor = "#228215";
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
            input.value = "Enter value";
        }
        else if (btn.id === "backspace") {
            if (firstNum !== "" && operator === "" && secondNum === "") {
                firstNum = firstNum.slice(0, -1);
                input.value = firstNum
            }
            else if (firstNum !== "" && operator !== "" && secondNum === "") {
                operator = "";
                input.value = firstNum + operator;
            }
            else {
                secondNum = secondNum.slice(0 , -1);
                input.value = firstNum + operator + secondNum;
            }
        }
    })
})

function operate(operator, firstNum, secondNum) {
    if (operator === "+") {
        result = parseFloat(firstNum) + parseFloat(secondNum);
    }
    else if (operator === "-") {
        result = parseFloat(firstNum) - parseFloat(secondNum);
    }
    else if (operator === "÷") {
        result = parseFloat(firstNum) / parseFloat(secondNum);
    }
    else if (operator === "×") {
        result = parseFloat(firstNum) * parseFloat(secondNum);
    }
    else {
        result = 0;
    }

    return result;
}