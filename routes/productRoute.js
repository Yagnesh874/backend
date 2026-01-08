const express = require("express");
const ensureAuthencticated = require("../middlware/Auth");
const router = express.Router();

router.get("/", ensureAuthencticated, (req, res) => {
    console.log("User logged user : ",req.user);
    
  res.status(200).json([
    {
      name: "Mobile",
      price: 10000,
    },
    {
      name: "TV",
      price: 20000,
    },
    {
      name: "Headphone",
      price: 4000,
    },
  ]);
});

module.exports = router;
