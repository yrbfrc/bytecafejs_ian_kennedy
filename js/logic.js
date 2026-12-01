// =====================================================================
// logic.js – pure functions for The Byte Café
// These functions only use their arguments, so they are easy to test.
// =====================================================================

// Format a price using Kenyan shillings and locale separators.
export function formatPrice(amount) {
  return `KSh ${amount.toLocaleString('en-KE')}`;
}

// Return a friendly greeting for the supplied hour (0–23).
export function greeting(hour) {
  if (hour < 12) {
    return 'Good morning';
  } else if (hour < 17) {
    return 'Good afternoon';
  }
  return 'Good evening';
}

// The café is open Monday–Saturday from 7:00 through 20:59.
export function isOpen(day, hour) {
  return day >= 1 && day <= 6 && hour >= 7 && hour < 21;
}

// Keep all items, or return only items in the selected category.
export function filterByCategory(items, category) {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

// Search item names and descriptions without case or surrounding-space differences.
export function searchItems(items, text) {
  const query = text.trim().toLowerCase();
  return items.filter((item) =>
    item.name.toLowerCase().includes(query) ||
    item.description.toLowerCase().includes(query));
}

// Add each order line's price multiplied by its quantity.
export function orderTotal(order) {
  return order.reduce((sum, line) => sum + line.price * line.qty, 0);
}

// Count individual units rather than distinct order lines.
export function countItems(order) {
  return order.reduce((sum, line) => sum + line.qty, 0);
}

// Return a new order array, incrementing an existing line or adding a new one.
export function addToOrder(order, item) {
  const existing = order.find((line) => line.id === item.id);
  if (existing) {
    return order.map((line) =>
      (line.id === item.id ? { ...line, qty: line.qty + 1 } : line));
  }
  return [...order, { id: item.id, name: item.name, price: item.price, qty: 1 }];
}

// Return a new order array without the line matching this id.
export function removeFromOrder(order, id) {
  return order.filter((line) => line.id !== id);
}
