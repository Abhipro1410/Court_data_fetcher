const express = require("express");
const router = express.Router();
const { fetchCourtData } = require("../controllers/courtController");

router.post("/fetch", fetchCourtData);

module.exports = router;
