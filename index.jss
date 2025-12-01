const display = document.getElementById("display");

function appendToDisplay(input){
    // Prevent multiple operators in a row
    const lastChar = display.value.slice(-1);
    const operators = ['+', '-', '*', '/'];
    
    if (operators.includes(input) && operators.includes(lastChar)) {
        // Replace the last operator with the new one
        display.value = display.value.slice(0, -1) + input;
    } else {
        display.value += input;
    }
}

function clearDisplay(){
    display.value = "";
}

function calculate(){
    try{
        // If the expression ends with an operator, evaluate without the last operator
        let expression = display.value;
        const operators = ['+', '-', '*', '/'];
        const lastChar = expression.slice(-1);
        
        if (operators.includes(lastChar)) {
            expression = expression.slice(0, -1);
        }
        
        // If expression is empty or just an operator, return 0
        if (!expression || operators.includes(expression)) {
            display.value = "0";
            return;
        }
        
        // Evaluate the expression
        const result = eval(expression);
        
        // Handle division by zero and other math errors
        if (!isFinite(result)) {
            display.value = "Math Error";
        } else {
            display.value = result;
        }
        
    }
    catch(error){
        display.value = "Syntax Error";
    }
}