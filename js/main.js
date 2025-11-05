const calculatorContainer = document.querySelector(".calculatorContainer");
const displayArea = document.querySelector(".display-area");


// clear
function clearDisplayArea() {
    displayArea.textContent = '';
}

//add
function addToDisplayArea(value) {
    displayArea.textContent += value;
}

// calc
calculatorContainer.addEventListener('click', (btn) => {
    if (btn.target.nodeName == "BUTTON") {
        switch (btn.target.textContent) {
            case "AC":
                clearDisplayArea();
                break;
            case "DEL":
                clearOneValue();
                break;
            case "=":
                evaluate();
                break;
            default:
                addToDisplayArea(btn.target.textContent);
        }
    }
});

function clearOneValue() {
    let currentContent = displayArea.textContent;
    displayArea.textContent = currentContent.substring(0, currentContent.length - 1);
}

function evaluate() {
    try {
        let expression = displayArea.textContent;
        expression = expression.replace(/×/g, "*").replace(/÷/g, "/")
        let result = eval(expression);
        displayArea.textContent = result;
    } catch {
        displayArea.textContent = "Syntax Error";
    }
}
