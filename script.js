const display = document.getElementById("display");

function appendValue(value){
    display.value += value;
}

function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value = display.value.slice(0,-1);
}

function calculate() {
    try {
        let expression = display.value;

        // Percentage ko decimal me convert karega
        expression = expression.replace(/(\d+(\.\d+)?)%/g, "($1/100)");

        display.value = eval(expression);
    } catch (e) {
        display.value = "Error";
    }
}