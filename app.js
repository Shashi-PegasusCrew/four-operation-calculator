const inputA = document.getElementById('a');
const inputB = document.getElementById('b');
const operationsEl = document.getElementById('operations');
const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const resultBox = resultEl.closest('.result-box');
const opButtons = operationsEl.querySelectorAll('.op-btn');

/**
 * Return the sum of two numbers.
 */
function add(a, b) {
  return a + b;
}

/**
 * Return the difference of two numbers.
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Return the product of two numbers.
 */
function multiply(a, b) {
  return a * b;
}

/**
 * Return the quotient of two numbers.
 */
function divide(a, b) {
  return a / b;
}

/**
 * Display a validation or calculation error message.
 */
function showError(message) {
  resultBox.classList.remove('is-success');
  resultBox.classList.add('is-error');
  expressionEl.textContent = 'Error';
  resultEl.textContent = message;
}

/**
 * Display the calculated expression and numeric result.
 */
function showResult(a, op, b, value) {
  const cleanValue = Object.is(value, -0) ? 0 : value;
  resultBox.classList.remove('is-error');
  resultBox.classList.add('is-success');
  expressionEl.textContent = `${a} ${op} ${b} =`;
  resultEl.textContent = String(cleanValue);
}

/**
 * Highlight the most recently clicked operation button.
 */
function setActiveButton(activeButton) {
  opButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn === activeButton);
  });
}

operationsEl.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-op]');
  if (!button) {
    return;
  }

  const op = button.dataset.op;
  setActiveButton(button);

  // Detect malformed numeric input typed into <input type="number"> before empty checks.
  if (inputA.validity.badInput || inputB.validity.badInput) {
    showError('Please enter valid numbers.');
    return;
  }

  const rawA = inputA.value.trim();
  const rawB = inputB.value.trim();

  // Check for blank inputs before calling Number(), since Number('') === 0.
  if (rawA === '' || rawB === '') {
    showError('Please enter both numbers.');
    return;
  }

  const numA = Number(rawA);
  const numB = Number(rawB);

  if (!Number.isFinite(numA) || !Number.isFinite(numB)) {
    showError('Please enter valid numbers.');
    return;
  }

  let output;

  switch (op) {
    case '+':
      output = add(numA, numB);
      break;
    case '-':
      output = subtract(numA, numB);
      break;
    case '*':
      output = multiply(numA, numB);
      break;
    case '/':
      if (numB === 0) {
        showError('Cannot divide by zero.');
        return;
      }
      output = divide(numA, numB);
      break;
    default:
      return;
  }

  if (!Number.isFinite(output)) {
    showError('Please enter valid numbers.');
    return;
  }

  showResult(numA, op, numB, output);
});
