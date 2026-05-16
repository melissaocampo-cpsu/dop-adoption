const express = require("express");
const router = express.Router();

const Dog = require("../controllers/dogController");

router.get("/dogs", Dog.getDogs);
router.post("/dogs", Dog.addDog);
router.put("/dogs/:id", Dog.adoptDog);

module.exports = router;