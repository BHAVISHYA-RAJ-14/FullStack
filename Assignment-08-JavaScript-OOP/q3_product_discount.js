/**
 * Q3. Product Discount System
 * Demonstrates constructor functions, prototype methods, and abstraction.
 * Abstraction hides the discount formula inside applyDiscount(), exposing only
 * a clean interface to callers.
 */

function Product(name, price) {
  this.name = name;
  this.price = price;
}

// Prototype method shared across all Product instances
Product.prototype.applyDiscount = function (percent) {
  if (typeof percent !== "number" || percent < 0 || percent > 100) {
    throw new Error("Discount percentage must be between 0 and 100.");
  }
  const discountAmount = (this.price * percent) / 100;
  const discountedPrice = Number((this.price - discountAmount).toFixed(2));
  return discountedPrice;
};

console.log("=== Q3: Product Discount System ===");

const laptop = new Product("Ultrabook Laptop", 65000);
const headphones = new Product("Wireless Headphones", 4500);
const keyboard = new Product("Mechanical Keyboard", 3200);

const catalog = [
  { product: laptop, discount: 15 },
  { product: headphones, discount: 25 },
  { product: keyboard, discount: 10 },
];

// Callers rely on the abstracted applyDiscount() method without repeating math
catalog.forEach(({ product, discount }) => {
  const finalPrice = product.applyDiscount(discount);
  console.log(
    `${product.name}: Original Rs. ${product.price} | ${discount}% Off -> Final Rs. ${finalPrice}`
  );
});
