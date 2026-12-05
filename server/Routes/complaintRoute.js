
const express = require("express");
const Complaint = require("../Model/ComplaintModel");

const router = express.Router();

// Submit complaint or feedback
router.post("/add", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    const complaint = await Complaint.create({
      name,
      email,
      subject,
      message
    });

    res.status(201).json({
      message: "Message sent successfully!",
      data: complaint
    });

  } catch (error) {
    res.status(500).json({
      message: "Message submission failed"
    });
  }
});

module.exports = router;
