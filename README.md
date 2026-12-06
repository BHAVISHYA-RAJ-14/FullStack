# FullStack Assignments & Projects

This repository contains completed Full-Stack Web Development assignments and projects on `main` (and earlier JavaScript basics on the `JavaScript` branch).

## Repository Structure

### 1. `Assignment-08-JavaScript-OOP/`
JavaScript ES6+ OOP, prototypes, error handling, and array methods (`map`, `filter`, `reduce`, `sort`):
- `q1_student_result.js` — `Student` class with `reduce()` average & grade calculation
- `q2_online_food_ordering.js` — `calculateBill()` with `map()`, `reduce()`, and `try-catch`
- `q3_product_discount.js` — `Product` constructor & `applyDiscount()` prototype method
- `q4_employee_inheritance.js` — `Employee` & `Manager` runtime polymorphism
- `q5_ride_sharing.js` — `User`, `Driver`, and `Trip` fare calculation & validation
- `q6_ecommerce_inventory.js` — `filter()`, `sort()`, `reduce()`, and category grouping
- `q7_banking_app.js` — `BankAccount` with private `#balance` field
- `q8_movie_ticket_booking.js` — `MovieTicket`, `OnlineTicket`, and prototype chain
- `q9_fitness_analytics.js` — `FitnessAnalytics` dataset methods & empty-array guard

Run any file with Node.js:
```bash
node Assignment-08-JavaScript-OOP/q1_student_result.js
```

### 2. `Assignment-09-Responsive-CSS/`
Pure Semantic HTML5 & Responsive CSS (zero JavaScript, zero frameworks), named by question:
- `responsive-image-filter-gallery.html` / `.css`
- `responsive-web-design-layout.html` / `.css`
- `responsive-cards-with-media-queries.html` / `.css`
- `responsive-typography.html` / `.css`
- `filter-cards-with-animation.html` / `.css`
- `responsive-css-cheat-sheet.html` / `.css`
- `combined-responsive-web-demo.html` / `.css`
- `filter-comparison-layout.html` / `.css`
- `responsive-design-principles-summary.html` / `.css`
- `responsive-dashboard-summary.html` / `.css`

### 3. `Assignment-09-jQuery/`
Interactive DOM scripting, traversal, animations, `jQuery.noConflict(true)`, and validation (`q1`–`q10`):
- `q1-welcome-greeting.*` through `q10-registration-validation.*`

### 4. `Assignment-10-Bootstrap/`
Responsive layouts and components built with Bootstrap 5 via CDN (`q1`–`q10`):
- `q1-company-landing-page.*` through `q10-travel-agency-showcase.*`

### 5. `Assignment-10-AJAX-JSON-Server/`
Each question has an isolated `db.json` with 5+ records and runs on its own port (`3001`–`3006`):
```bash
cd Assignment-10-AJAX-JSON-Server
npm install
npm run q1   # Port 3001 - Live Search (jQuery AJAX)
npm run q2   # Port 3002 - Employee Status Dashboard (XMLHttpRequest + PATCH)
npm run q3   # Port 3003 - Task Manager With Filters (jQuery AJAX + Query Params)
npm run q4   # Port 3004 - Multi-API Dashboard (Fetch + Promise.all)
npm run q5   # Port 3005 - College Timetable Viewer (Fetch)
npm run q6   # Port 3006 - User Registration With Duplicate Check (Axios GET + POST)
```

### 6. `student-result-app/`
React CRUD application using `useState` only (no `useEffect`), Fetch API, and JSON Server:
```bash
cd student-result-app
npm install
npm run server   # Starts JSON Server on http://localhost:5000
npm start        # Starts React app on http://localhost:3000
```
