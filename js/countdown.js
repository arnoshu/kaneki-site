// countdown.js — requirement (c): my own JS function, on index.html only.
// "The 1000 − 7 Counter": the user picks a start number and a step,
// and the function counts down step by step until it can't go lower.

let countdownTimer = null;

function startCountdown() {
  const startInput = document.getElementById("startNum");
  const stepInput = document.getElementById("stepNum");
  const nameInput = document.getElementById("yourName");
  const output = document.getElementById("ticker");

  const start = parseInt(startInput.value, 10);
  const step = parseInt(stepInput.value, 10);
  const name = nameInput.value.trim() || "Kaneki";

  // check the user's input
  if (isNaN(start) || isNaN(step) || start < 1 || step < 1) {
    output.textContent = "Please enter two whole numbers bigger than 0.";
    return;
  }
  if (step >= start) {
    output.textContent = "The step has to be smaller than the start number.";
    return;
  }
  if (start / step > 300) {
    output.textContent = "That would take more than 300 steps. Try a bigger step or smaller start.";
    return;
  }

  // stop any countdown that is still running
  clearInterval(countdownTimer);
  output.textContent = "";

  let current = start;
  let steps = 0;

  countdownTimer = setInterval(() => {
    const next = current - step;
    output.textContent += current + " − " + step + " = " + next + "   ";
    output.scrollTop = output.scrollHeight;
    current = next;
    steps++;

    if (current - step < 0) {
      clearInterval(countdownTimer);
      const final = document.createElement("span");
      final.className = "final";
      final.textContent = name + " survived " + steps + " steps and reached " + current + ".";
      output.appendChild(final);
    }
  }, 120);
}

document.getElementById("countBtn").addEventListener("click", startCountdown);
