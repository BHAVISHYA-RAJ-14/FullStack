/**
 * Q8. Movie Ticket Booking System
 * Demonstrates class inheritance and JavaScript prototype chain lookup.
 */

class MovieTicket {
  constructor(movieName, seatNo, price) {
    this.movieName = movieName;
    this.seatNo = seatNo;
    this.price = price;
  }
}

// Explicitly attach printTicket() to MovieTicket.prototype
MovieTicket.prototype.printTicket = function () {
  console.log(
    `[Ticket] Movie: "${this.movieName}" | Seat: ${this.seatNo} | Base Price: Rs. ${this.price}`
  );
};

class OnlineTicket extends MovieTicket {
  constructor(movieName, seatNo, price, convenienceFee) {
    super(movieName, seatNo, price);
    this.convenienceFee = convenienceFee;
  }

  getTotalAmount() {
    return this.price + this.convenienceFee;
  }
}

console.log("=== Q8: Movie Ticket Booking System ===");

const ticket1 = new OnlineTicket("Interstellar IMAX", "B-14", 450, 55);
const ticket2 = new OnlineTicket("Inception", "D-08", 350, 45);

// OnlineTicket inherits printTicket() via prototype chain from MovieTicket.prototype
ticket1.printTicket();
console.log(`Convenience Fee: Rs. ${ticket1.convenienceFee} | Total Amount: Rs. ${ticket1.getTotalAmount()}`);

ticket2.printTicket();
console.log(`Convenience Fee: Rs. ${ticket2.convenienceFee} | Total Amount: Rs. ${ticket2.getTotalAmount()}`);

// Verify prototype chain relationship
console.log(
  "Prototype chain check (OnlineTicket uses MovieTicket.prototype.printTicket):",
  Object.getPrototypeOf(OnlineTicket.prototype) === MovieTicket.prototype
);
