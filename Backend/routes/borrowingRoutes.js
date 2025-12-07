const express = require("express");
const router = express.Router();
const controller = require("../controllers/borrowingController");

router.get("/", controller.getBorrowings);
router.post("/", controller.addBorrowing);
router.put("/:id", controller.updateBorrowing);
router.delete("/:id", controller.deleteBorrowing);

module.exports = router;
