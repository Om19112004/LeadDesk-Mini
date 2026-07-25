const express = require("express");
const router = express.Router();

const {
  createLead,
  getLeads,
  updateLeadStatus,
} = require("../controllers/leadController");

router.get("/", getLeads);
router.post("/", createLead);
router.patch("/:id", updateLeadStatus);
module.exports = router;