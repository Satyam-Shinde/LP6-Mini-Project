const express = require("express");

const router = express.Router();

const {
  predictChurn
} = require("../controllers/predictController");

router.post("/", predictChurn);

module.exports = router;
