/**
 * Q7. Banking Application
 * Demonstrates ES6 private class fields (#balance), encapsulation, and try-catch validation.
 */

class BankAccount {
  #balance;

  constructor(accountHolder, initialBalance = 0) {
    if (initialBalance < 0) {
      throw new Error("Initial balance cannot be negative.");
    }
    this.accountHolder = accountHolder;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Deposit amount must be a positive number.");
    }
    this.#balance += amount;
    console.log(`Deposited Rs. ${amount}. New balance: Rs. ${this.#balance}`);
  }

  withdraw(amount) {
    if (typeof amount !== "number" || amount <= 0) {
      throw new Error("Withdrawal amount must be a positive number.");
    }
    if (amount > this.#balance) {
      throw new Error(
        `Insufficient balance! Attempted to withdraw Rs. ${amount}, available balance is Rs. ${this.#balance}.`
      );
    }
    this.#balance -= amount;
    console.log(`Withdrew Rs. ${amount}. Remaining balance: Rs. ${this.#balance}`);
  }

  getBalance() {
    return this.#balance;
  }
}

console.log("=== Q7: Banking Application ===");

const account = new BankAccount("Bhavishya Raj", 5000);
console.log(`Account Holder: ${account.accountHolder} | Initial Balance: Rs. ${account.getBalance()}`);

// Valid deposits and withdrawal
try {
  account.deposit(2500);
  account.deposit(1500);
  account.withdraw(3000);
} catch (error) {
  console.error("Transaction Error:", error.message);
}

// Invalid withdrawal (insufficient balance)
try {
  account.withdraw(15000);
} catch (error) {
  console.error("Withdrawal Blocked:", error.message);
}

console.log(`Final Verified Balance: Rs. ${account.getBalance()}`);
