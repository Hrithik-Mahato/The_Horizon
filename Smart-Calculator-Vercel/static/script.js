const form = document.getElementById("calculator");
const controls = document.getElementById("controls");
const first = document.getElementById("a");
const second = document.getElementById("b");
const display = document.getElementById("display");
const state = document.getElementById("state");
const expression = document.getElementById("expression");

// These three elements let you inspect the actual API call below the calculator.
const requestBox = document.getElementById("request");
const responseBox = document.getElementById("response");
const statusBox = document.getElementById("status");

function showExpression() {
    const symbols = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    const symbol = symbols[form.elements.op.value];
    state.textContent = "Expression";
    expression.textContent = "";
    display.className = "";
    display.textContent = (first.value || "?") + " " + symbol + " " + (second.value || "?");
    display.classList.toggle("long", display.textContent.length > 12);
    requestBox.textContent = "Press Calculate to send a request.";
    responseBox.textContent = "No response yet.";
    statusBox.textContent = "";
}

form.addEventListener("input", showExpression);

document.getElementById("clear").onclick = function () {
    first.value = "";
    second.value = "";
    form.elements.op.value = "+";
    showExpression();
    first.focus();
};

form.addEventListener("submit", async function (event) {
    event.preventDefault();  // Keep the browser on this page.

    // 1. Read the two numbers and the selected operation.
    const data = {
        a: first.valueAsNumber,
        op: form.elements.op.value,
        b: second.valueAsNumber
    };
    showExpression();
    expression.textContent = display.textContent;
    state.textContent = "Calculating";
    display.textContent = "…";
    controls.disabled = true;
    requestBox.textContent = JSON.stringify(data, null, 2);
    responseBox.textContent = "Waiting for Python…";

    try {
        // 2. Send JSON to the route defined in app.py.
        const response = await fetch("/api/calculate", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        // 3. Show the response, including any error returned by Python.
        statusBox.textContent = "HTTP " + response.status;
        const reply = await response.json();
        responseBox.textContent = JSON.stringify(reply, null, 2);

        if (response.ok) {
            state.textContent = "Result";
            display.textContent = reply.result;
            display.classList.toggle("long", display.textContent.length > 12);
        } else {
            state.textContent = "Error";
            display.className = "error";
            display.textContent = reply.detail || "Please check your input.";
        }
    } catch (error) {
        state.textContent = "Error";
        display.className = "error";
        display.textContent = "Could not load the answer.";
        responseBox.textContent = "Check the server and try again. Open this page through FastAPI or Vercel.";
    } finally {
        controls.disabled = false;
    }
});
