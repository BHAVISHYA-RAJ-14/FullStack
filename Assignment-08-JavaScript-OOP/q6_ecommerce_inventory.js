/**
 * Q6. E-Commerce Inventory System
 * Demonstrates filter(), sort(), reduce(), and object grouping across categories.
 */

const inventory = [
  { id: 1, name: "Mechanical Keyboard", category: "Electronics", price: 3200, stock: 4 },
  { id: 2, name: "Wireless Mouse", category: "Electronics", price: 1200, stock: 18 },
  { id: 3, name: "Cotton T-Shirt", category: "Apparel", price: 699, stock: 3 },
  { id: 4, name: "Running Shoes", category: "Footwear", price: 2800, stock: 12 },
  { id: 5, name: "Denim Jacket", category: "Apparel", price: 2400, stock: 2 },
  { id: 6, name: "Study Desk Lamp", category: "Home", price: 1500, stock: 9 },
];

// 1. Filter products with stock <= threshold (default 5)
function getLowStockProducts(products, threshold = 5) {
  return products.filter((product) => product.stock <= threshold);
}

// 2. Sort products by price ascending without mutating original array
function sortProductsByPrice(products) {
  return [...products].sort((a, b) => a.price - b.price);
}

// 3. Calculate total monetary value of all inventory (price * stock)
function calculateTotalInventoryValue(products) {
  return products.reduce((total, product) => total + product.price * product.stock, 0);
}

// 4. Group products by category using reduce()
function groupByCategory(products) {
  return products.reduce((groups, product) => {
    const key = product.category;
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(product);
    return groups;
  }, {});
}

console.log("=== Q6: E-Commerce Inventory System ===");
console.log("Low Stock Products (<= 5):", getLowStockProducts(inventory));
console.log(
  "Sorted by Price (Ascending):",
  sortProductsByPrice(inventory).map((p) => `${p.name} (Rs. ${p.price})`)
);
console.log("Total Inventory Value: Rs.", calculateTotalInventoryValue(inventory));
console.log("Grouped by Category:", groupByCategory(inventory));
