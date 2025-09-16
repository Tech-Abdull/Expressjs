// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Middleware to allow only during working hours (Mon-Fri, 9-17)
function workingHours(req, res, next) {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 6 = Saturday
  const hour = now.getHours();

  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next();
  } else {
    res.send("<h1>Sorry! The website is only available during working hours (Mon-Fri, 9AM–5PM).</h1>");
  }
}

// Set view engine (EJS)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(workingHours);
app.use(express.static(path.join(__dirname, "public"))); // for CSS

// Routes
app.get("/", (req, res) => {
  res.render("home");
});

app.get("/services", (req, res) => {
  res.render("services");
});

app.get("/contact", (req, res) => {
  res.render("contact");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
