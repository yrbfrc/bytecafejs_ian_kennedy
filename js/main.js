// =====================================================================
// main.js – The Byte Café
// Partner A: Ian Wafula (COM/3462/26)   Partner B: Kennedy
// The page is built from data and state; this file connects that data to
// the DOM, handles user events, validates bookings, and loads menu JSON.
// =====================================================================
import {
  formatPrice, greeting, isOpen, filterByCategory, searchItems,
  orderTotal, countItems, addToOrder, removeFromOrder,
} from './logic.js';

console.log('main.js is running');

// Update the date-related parts of the hero and footer from the visitor's clock.
const now = new Date();
document.querySelector('#year').textContent = now.getFullYear();
document.querySelector('#greeting').textContent = `${greeting(now.getHours())}!`;

// Let CSS display the current opening state with the matching status class.
const openStatus = document.querySelector('#open-status');
if (isOpen(now.getDay(), now.getHours())) {
  openStatus.textContent = 'Open now';
  openStatus.classList.add('is-open');
} else {
  openStatus.textContent = 'Closed – see you soon';
  openStatus.classList.add('is-closed');
}

// Keep the menu, current filters, and order as the source of truth for rendering.
let menu = [];
let category = 'all';
let searchText = '';
let order = loadOrder();

// Cache menu elements so every render updates the same table and status message.
const menuBody = document.querySelector('#menu-body');
const menuStatus = document.querySelector('#menu-status');

// Build a row with text nodes so menu data is never interpreted as HTML.
function createRow(item) {
  const tr = document.createElement('tr');

  const name = document.createElement('td');
  name.textContent = item.name;

  const description = document.createElement('td');
  description.textContent = item.description;

  const size = document.createElement('td');
  size.textContent = item.size;

  const price = document.createElement('td');
  price.textContent = item.price;
  price.classList.add('num');

  const action = document.createElement('td');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'add-btn';
  button.textContent = 'Add';
  button.dataset.id = item.id;
  button.setAttribute('aria-label', `Add ${item.name} to your order`);
  action.append(button);

  tr.append(name, description, size, price, action);
  return tr;
}

// Redraw the table from menu data and current filter/search state.
function renderMenu() {
  const visible = searchItems(filterByCategory(menu, category), searchText);
  menuBody.replaceChildren();
  for (const item of visible) {
    menuBody.append(createRow(item));
  }

  if (visible.length === 0) {
    menuStatus.textContent = menu.length === 0
      ? 'The menu is not available yet.'
      : 'No items match your search.';
  } else {
    menuStatus.textContent = `Showing ${visible.length} of ${menu.length} items`;
  }
  menuStatus.classList.remove('is-error');
}

// Use one delegated click listener so the filters continue working as a group.
const filters = document.querySelector('.filters');
filters.addEventListener('click', (event) => {
  const button = event.target.closest('.filter');
  if (!button) return;

  category = button.dataset.category;
  for (const filter of filters.querySelectorAll('.filter')) {
    filter.classList.toggle('is-active', filter === button);
  }
  renderMenu();
});

// Re-render immediately as the customer types a menu search.
document.querySelector('#search').addEventListener('input', (event) => {
  searchText = event.target.value;
  renderMenu();
});

// Delegate Add clicks from the table body, including rows created after filtering.
menuBody.addEventListener('click', (event) => {
  const button = event.target.closest('.add-btn');
  if (!button) return;

  const id = Number(button.dataset.id);
  const item = menu.find((menuItem) => menuItem.id === id);
  if (!item) return;
  order = addToOrder(order, item);
  saveOrder();
  renderOrder();
});

// Cache order elements because renderOrder updates them after each change.
const orderList = document.querySelector('#order-list');
const orderEmpty = document.querySelector('#order-empty');

// Draw the current order safely and keep its total and navigation badge in sync.
function renderOrder() {
  orderList.replaceChildren();
  for (const line of order) {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.className = 'item-name';
    name.textContent = line.name;

    const quantity = document.createElement('span');
    quantity.className = 'qty';
    quantity.textContent = `× ${line.qty}`;

    const price = document.createElement('span');
    price.className = 'line-price';
    price.textContent = formatPrice(line.price * line.qty);

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'remove-btn';
    remove.dataset.id = line.id;
    remove.setAttribute('aria-label', `Remove ${line.name} from your order`);
    remove.textContent = '×';

    li.append(name, quantity, price, remove);
    orderList.append(li);
  }

  orderEmpty.hidden = order.length > 0;
  document.querySelector('#order-total').textContent = formatPrice(orderTotal(order));
  document.querySelector('#order-count').textContent = countItems(order);
}

// Delegate remove clicks because order lines are recreated whenever the order changes.
orderList.addEventListener('click', (event) => {
  const button = event.target.closest('.remove-btn');
  if (!button) return;

  order = removeFromOrder(order, Number(button.dataset.id));
  saveOrder();
  renderOrder();
});

// Clearing the order updates state, persistent storage, and the visible panel together.
document.querySelector('#clear-order').addEventListener('click', () => {
  order = [];
  saveOrder();
  renderOrder();
});

// Persist the order as JSON because localStorage stores strings only.
function saveOrder() {
  try {
    localStorage.setItem('byteCafeOrder', JSON.stringify(order));
  } catch (error) {
    console.warn('Could not save the order in this browser:', error);
  }
}

// Restore valid saved order data, while recovering cleanly from malformed storage.
function loadOrder() {
  try {
    const saved = localStorage.getItem('byteCafeOrder');
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((line) =>
      line && Number.isFinite(Number(line.id)) &&
      typeof line.name === 'string' &&
      Number.isFinite(Number(line.price)) &&
      Number.isInteger(Number(line.qty)) && Number(line.qty) > 0)
      .map((line) => ({
        id: Number(line.id),
        name: line.name,
        price: Number(line.price),
        qty: Number(line.qty),
      }));
  } catch (error) {
    console.warn('Could not restore the saved order:', error);
    return [];
  }
}

// Use the browser's validity flags to give each booking field a clear explanation.
const form = document.querySelector('#booking-form');
const result = document.querySelector('#booking-result');
form.noValidate = true;

// Explain the first native or custom validation failure for a field.
function messageFor(input) {
  const validity = input.validity;
  if (validity.valueMissing) return 'Please fill in this field.';
  if (validity.typeMismatch) return 'Please enter a valid email address.';
  if (validity.tooShort) return `Please enter at least ${input.minLength} characters.`;
  if (validity.rangeUnderflow || validity.rangeOverflow) {
    return `Guests must be between ${input.min} and ${input.max}.`;
  }
  if (validity.customError) return input.validationMessage;
  return '';
}

// Validate one field, including the booking rule that dates cannot be in the past.
function checkField(input) {
  if (input.id === 'date') {
    let dateMessage = '';
    if (input.value) {
      const current = new Date();
      const month = String(current.getMonth() + 1).padStart(2, '0');
      const day = String(current.getDate()).padStart(2, '0');
      const today = `${current.getFullYear()}-${month}-${day}`;
      if (input.value < today) dateMessage = 'The date cannot be in the past.';
    }
    input.setCustomValidity(dateMessage);
  }

  const message = messageFor(input);
  document.querySelector(`#${input.id}-error`).textContent = message;
  input.classList.toggle('is-invalid', message !== '');
  input.setAttribute('aria-invalid', String(message !== ''));
  return message === '';
}

// Check fields after the customer leaves them, rather than interrupting typing.
const fields = form.querySelectorAll('input');
for (const input of fields) {
  input.addEventListener('blur', () => checkField(input));
}

// Keep the optional message character count visible and accurate.
const messageBox = document.querySelector('#message');
const messageCount = document.querySelector('#message-count');
messageBox.addEventListener('input', () => {
  messageCount.textContent = `${messageBox.value.length} / 200 characters`;
});

// Stop navigation on submit, report all invalid fields, and confirm valid requests.
form.addEventListener('submit', (event) => {
  event.preventDefault();
  let allValid = true;
  for (const input of fields) {
    if (!checkField(input)) allValid = false;
  }
  if (!allValid) {
    form.querySelector('.is-invalid')?.focus();
    result.textContent = '';
    return;
  }

  const data = Object.fromEntries(new FormData(form));
  result.textContent =
    `Thank you, ${data.name}! Your table for ${data.guests} on ${data.date} is requested.`;
  form.reset();
  for (const input of fields) {
    input.classList.remove('is-invalid');
    input.setAttribute('aria-invalid', 'false');
    document.querySelector(`#${input.id}-error`).textContent = '';
  }
  messageCount.textContent = '0 / 200 characters';
});

// Fetch the menu asynchronously and handle both HTTP and network failures.
async function loadMenu() {
  menuStatus.textContent = 'Loading the menu…';
  menuStatus.classList.remove('is-error');
  try {
    const response = await fetch('data/menu.json');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const loadedMenu = await response.json();
    if (!Array.isArray(loadedMenu)) {
      throw new Error('The menu data is not an array.');
    }
    menu = loadedMenu;
    renderMenu();
  } catch (error) {
    console.error('Could not load the menu:', error);
    menuStatus.textContent = 'Sorry, the menu could not be loaded. Please try again.';
    menuStatus.classList.add('is-error');
  }
}

// Show the saved order immediately while the menu is being fetched.
renderOrder();
loadMenu();
