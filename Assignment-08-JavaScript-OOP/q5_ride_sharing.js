/**
 * Q5. Ride-Sharing Application
 * Demonstrates multi-class design (User, Driver, Trip) and error handling.
 */

class User {
  constructor(name, rating) {
    this.name = name;
    this.rating = rating;
  }
}

class Driver extends User {
  constructor(name, rating, vehicleModel, plateNumber) {
    super(name, rating);
    this.vehicleModel = vehicleModel;
    this.plateNumber = plateNumber;
  }

  getDriverInfo() {
    return `${this.name} (${this.rating}★) - ${this.vehicleModel} [${this.plateNumber}]`;
  }
}

class Trip {
  constructor(fromLocation, toLocation, distance, driver = null) {
    this.fromLocation = fromLocation;
    this.toLocation = toLocation;
    this.distance = distance;
    this.driver = driver;
  }

  calculateFare() {
    if (
      this.distance === undefined ||
      this.distance === null ||
      typeof this.distance !== "number" ||
      Number.isNaN(this.distance)
    ) {
      throw new Error("Distance must be provided as a valid number.");
    }
    if (this.distance < 0) {
      throw new Error("Distance cannot be negative.");
    }

    const baseFare = 40;
    const perKmRate = 14;
    return baseFare + this.distance * perKmRate;
  }
}

console.log("=== Q5: Ride-Sharing Application ===");

const driver1 = new Driver("Suresh Kumar", 4.9, "Maruti Dzire", "DL-01-AB-4321");

const tripScenarios = [
  new Trip("Connaught Place", "Cyber Hub", 22, driver1),
  new Trip("Airport T3", "Noida Sector 62", -5, driver1),
  new Trip("Indiranagar", "Whitefield"),
];

tripScenarios.forEach((trip, index) => {
  try {
    const fare = trip.calculateFare();
    console.log(
      `Trip ${index + 1}: ${trip.fromLocation} -> ${trip.toLocation} (${trip.distance} km) | Driver: ${trip.driver.getDriverInfo()} | Fare: Rs. ${fare}`
    );
  } catch (error) {
    console.error(
      `Trip ${index + 1} Error (${trip.fromLocation} -> ${trip.toLocation}): ${error.message}`
    );
  }
});
