const express = require('express');
const userRoutes = require('./src/routes/user.routes')
const {errorHandler} = require('./src/middlewares/error.middleware')
const app = express();

app.use(express.json());
app.use("/api/users", userRoutes);
app.use(errorHandler);

module.exports = app