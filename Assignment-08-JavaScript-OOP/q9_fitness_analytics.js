/**
 * Q9. Fitness App Analytics
 * Demonstrates filter(), reduce(), map(), and empty-dataset validation.
 */

const workoutData = [
  { user: "A", steps: 8000, calories: 300 },
  { user: "B", steps: 12000, calories: 500 },
  { user: "C", steps: 4000, calories: 200 },
];

class FitnessAnalytics {
  constructor(data) {
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Workout dataset cannot be empty.");
    }
    this.data = data;
  }

  // Return users who walked more than 7000 steps using filter()
  getActiveUsers() {
    return this.data.filter((entry) => entry.steps > 7000);
  }

  // Calculate average calories burned using reduce()
  getAverageCalories() {
    const totalCalories = this.data.reduce((sum, entry) => sum + entry.calories, 0);
    return Number((totalCalories / this.data.length).toFixed(2));
  }

  // Format each user's activity summary using map()
  getUserSummary() {
    return this.data.map(
      (entry) =>
        `User ${entry.user} walked ${entry.steps} steps and burned ${entry.calories} kcal.`
    );
  }
}

console.log("=== Q9: Fitness App Analytics ===");

const analytics = new FitnessAnalytics(workoutData);
console.log("Active Users (> 7000 steps):", analytics.getActiveUsers());
console.log("Average Calories Burned:", analytics.getAverageCalories());
console.log("User Summaries:");
analytics.getUserSummary().forEach((msg) => console.log(" -", msg));

// Test empty dataset error handling
try {
  new FitnessAnalytics([]);
} catch (error) {
  console.error("Empty Dataset Error Handled:", error.message);
}
