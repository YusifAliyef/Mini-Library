const express = require("express");
const router = express.Router();
const booksController = require("../controllers/booksController");

router.get("/", booksController.getAll);
router.get("/:id", booksController.getById);
router.post("/", booksController.create);
router.put("/", booksController.update);
router.delete("/", booksController.remove);

module.exports = router;
