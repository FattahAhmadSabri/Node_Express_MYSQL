const express = require("express");
const { addStudent, updateEntry,deletedata } = require("../controller/studentController");
const router = express.Router();

router.post("/add/", addStudent);
router.put("/update/:id", updateEntry);
router.delete("/delete/:id",deletedata)

module.exports = router;
