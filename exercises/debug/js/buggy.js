// Bill Splitter – Part 9 Debug Clinic, completed implementation.

const tips = [0, 10, 15, 20];
let selectedTip = 0;

// Select the controls after the deferred script runs with the document ready.
const tipBox = document.querySelector('#tips');
const billInput = document.querySelector('#bill');
const peopleInput = document.querySelector('#people');
const result = document.querySelector('#result');
const form = document.querySelector('#split-form');

// Create exactly one button for each available tip percentage.
for (let index = 0; index < tips.length; index += 1) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'tip-btn';
  button.dataset.tip = tips[index];
  button.textContent = `${tips[index]}%`;
  button.classList.toggle('selected', tips[index] === selectedTip);
  tipBox.append(button);
}

// A single delegated listener handles both current and future tip buttons.
tipBox.addEventListener('click', (event) => {
  const button = event.target.closest('.tip-btn');
  if (!button) return;

  selectedTip = Number(button.dataset.tip);
  for (const tipButton of tipBox.querySelectorAll('.tip-btn')) {
    tipButton.classList.toggle('selected', tipButton === button);
  }
});

// Round currency values to the nearest whole shilling.
const round = (amount) => Math.round(amount);
const formatKsh = (amount) => `KSh ${amount.toLocaleString('en-KE')}`;

// Calculate and display the bill split without submitting/reloading the page.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const bill = Number(billInput.value);
  const people = Number(peopleInput.value);

  if (!Number.isFinite(people) || people < 1) {
    result.textContent = 'Please enter at least 1 person.';
    peopleInput.focus();
    return;
  }
  if (!Number.isFinite(bill) || bill < 0 || billInput.value === '') {
    result.textContent = 'Please enter a valid bill amount.';
    billInput.focus();
    return;
  }

  const total = round(bill + bill * selectedTip / 100);
  const each = round(total / people);
  result.textContent =
    `Total with ${selectedTip}% tip: ${formatKsh(total)} – each person pays ${formatKsh(each)}`;
});
