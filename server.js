const express = require('express');
const dotenv = require('dotenv').config();
const connectDb = require('./config/dbConnection');
connectDb();
const app = express();
const PORT = process.env.PORT || 5000;

//Middleware
app.use(express.json());// to accept JSON data in request body
const errorHandler = require("./middleware/errorHandler");

//routes
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
//error handler
app.use(errorHandler);//put after all routes

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});