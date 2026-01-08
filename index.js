require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./models/db");
const cors = require("cors");
const AuthRoutes = require("./routes/AuthRoutes");
const productRoutes = require("./routes/productRoute");

connectDB();
app.use(express.json());
app.use(cors());


app.use("/auth",AuthRoutes);
app.use("/products",productRoutes);


const PORT = process.env.PORT || 7070;

app.listen(PORT, () => {
  console.log(`The server is running at ${PORT}`);
});
