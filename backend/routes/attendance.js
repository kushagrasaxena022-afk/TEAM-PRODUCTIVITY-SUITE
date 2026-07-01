const express = require("express");
const router = express.Router();

let attendance = [];

router.post("/checkin", (req, res) => {
  attendance.push({
    date: new Date().toLocaleDateString(),
    status: "Present"
  });

  res.json({
    success: true,
    message: "Checked In"
  });
});

router.get("/", (req, res) => {
  res.json(attendance);
});

module.exports = router;