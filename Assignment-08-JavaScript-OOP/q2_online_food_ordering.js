/**
 * Q2. Online Food Ordering (map + reduce + Error Handling)
 * Demonstrates map(), reduce(), throwing custom errors, and try-catch handling.
 */

const menu = [
  { name: "Margherita Pizza", price: 299 },
  { name: "Veg Burger", price: 149 },
  { name: "Pasta Alfredo", price: 249 },
  { name: "Cold Coffee", price: 119 },
  { name: "Garlic Bread", price: 99 },
];

/**
 * Calculates total bill for an array of ordered item names.
 * @param {string[]} orderItems
 * @returns {{ itemPrices: Array<{item: string, price: number}>, total: number }}
 */
function calculateBill(orderItems) {
  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    throw new Error("Order list cannot be empty.");
  }

  // Use map() to resolve each ordered item to its price
  const itemPrices = orderItems.map((itemName) => {
    const found = menu.find(
      (menuItem) => menuItem.name.toLowerCase() === String(itemName).toLowerCase()
    );
    if (!found) {
      throw new Error(`Invalid menu item ordered: "${itemName}" is not on the menu.`);
    }
    return { item: found.name, price: found.price };
  });

  // Use reduce() to compute total bill amount
  const total = itemPrices.reduce((sum, entry) => sum + entry.price, 0);

  return { itemPrices, total };
}

console.log("=== Q2: Online Food Ordering ===");

// Valid order test
try {
  const validOrder = ["Margherita Pizza", "Cold Coffee", "Garlic Bread"];
  const bill = calculateBill(validOrder);
  console.log("Valid Order Breakdown:", bill.itemPrices);
  console.log(`Total Bill: Rs. ${bill.total}`);
} catch (error) {
  console.error("Order Error:", error.message);
}

// Invalid order test (triggers error handling)
try {
  const invalidOrder = ["Veg Burger", "Sushi Platter"];
  const bill = calculateBill(invalidOrder);
  console.log(`Total Bill: Rs. ${bill.total}`);
} catch (error) {
  console.error("Order Error Handled:", error.message);
}
