const swaggerUI = require("swagger-ui-express");
const swaggerSpec = require("./config/swagger");


require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const connectDB = require("./config/db");

connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());

app.use("/api-docs", swaggerUI.serve, swaggerUI.setup(swaggerSpec));

// Routes
app.use("/api/v1/auth", require("./routes/auth.routes"));
app.use("/api/v1/tasks", require("./routes/task.routes"));


// Test Route
app.get("/", (req, res) => {
  res.send("API Running Successfully 🚀");
});

// Start Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
