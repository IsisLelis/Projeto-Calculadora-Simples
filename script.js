let runningTotal = 0;
let buffer = "0";
let previousOperator;

const screen = document.querySelector('.screen');

function buttonClick(value) {
    if (isNaN(value)) {
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    screen.innerText = buffer;
}

function handleSymbol(symbol) {
    switch (symbol) {
        case 'C':
            buffer = '0';
            runningTotal = 0;
            break;

        case '=':
            if (!previousOperator) return;
            flushOperation(parseInt(buffer));
            buffer = runningTotal.toString();
            runningTotal = 0;
            previousOperator = null;
            break;

        case '←':
            buffer = buffer.length === 1 ? '0' : buffer.slice(0, -1);
            break;

        case '+':
        case '-':
        case '×':
        case '÷':
            handleMath(symbol);
            break;
    }
}

function handleMath(symbol) {
    const intBuffer = parseInt(buffer);

    if (runningTotal === 0) {
        runningTotal = intBuffer;
    } else {
        flushOperation(intBuffer);
    }

    previousOperator = symbol;
    buffer = '0';
}

function flushOperation(intBuffer) {
    if (previousOperator === '+') runningTotal += intBuffer;
    else if (previousOperator === '-') runningTotal -= intBuffer;
    else if (previousOperator === '×') runningTotal *= intBuffer;
    else if (previousOperator === '÷') runningTotal /= intBuffer;
}

function handleNumber(num) {
    buffer = buffer === "0" ? num : buffer + num;
}

/* SOLVER INTELIGENTE */
const solveBtn = document.getElementById("solveBtn");
const input = document.getElementById("inputCalc");
const result = document.getElementById("result");

solveBtn.addEventListener("click", () => {
    try {
        let expression = input.value
            .replace(/x/g, '*')
            .replace(/÷/g, '/');

        let res = eval(expression);

        result.innerText = `Resultado: ${res}`;
        result.classList.add("show");
    } catch {
        result.innerText = "Hmm... tenta outra conta 😅";
        result.classList.add("show");
    }
});

/* INIT */
document.querySelector('.calc-buttons').addEventListener('click', e => {
    buttonClick(e.target.innerText);
});