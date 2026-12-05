
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../Model/AdminModel");

const router = express.Router();
const Member = require("../Model/MemberModel");
const Volunteer = require("../Model/VolunteerModel");
const Donor = require("../Model/DonorModel");
const Complaint = require("../Model/ComplaintModel");
const adminAuth = require("../Middleware/adminAuth");

// Admin Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const admin = await Admin.findOne({
      email: email.toLowerCase().trim()
    });

    if (!admin) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      admin.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { adminId: admin._id, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("adminToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000
    });

    return res.status(200).json({
      message: "Admin login successful"
    });

  } catch (error) {
    console.error("Admin Login Error:", error);

    return res.status(500).json({
      message: "Login failed"
    });
  }
});

// Admin session check
router.get("/me", adminAuth, (req, res) => {
  res.json({
    authenticated: true,
    message: "Admin session active"
  });
});

//Dashboard overview
router.get("/dashboard", adminAuth, async (req, res) => {
  try {
    const [members, volunteers, donations, complaints] =
      await Promise.all([
        Member.countDocuments(),
        Volunteer.countDocuments(),
        Donor.countDocuments(),
        Complaint.countDocuments()
      ]);

    res.json({
      members,
      volunteers,
      donations,
      complaints
    });
  } catch (error) {
    res.status(500).json({
      message: "Dashboard data could not be loaded"
    });
  }
});

// Members list
router.get("/members", adminAuth, async (req, res) => {
  try {
    const members = await Member.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: "Could not load members" });
  }
});
// ===============================
// EDIT MEMBER
// ===============================
router.patch("/members/:id", adminAuth, async (req, res) => {
  try {
    const allowedFields = [
      "fullName",
      "email",
      "phone",
      "city",
      "membershipType"
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (updateData.email) {
      updateData.email = updateData.email.toLowerCase().trim();
    }

    const member = await Member.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    res.json({
      message: "Member updated successfully",
      data: member
    });

  } catch (error) {
    res.status(error.name === "ValidationError" || error.name === "CastError" ? 400 : 500)
      .json({ message: "Could not update member" });
  }
});

// DELETE MEMBER
router.delete("/members/:id", adminAuth, async (req, res) => {
  try {
    const member = await Member.findByIdAndDelete(req.params.id);

    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    res.json({ message: "Member deleted successfully" });

  } catch (error) {
    res.status(error.name === "CastError" ? 400 : 500)
      .json({ message: "Could not delete member" });
  }
});


// ===============================
// EDIT VOLUNTEER
// ===============================
router.patch("/volunteers/:id", adminAuth, async (req, res) => {
  try {
    const allowedFields = [
      "fullName",
      "phone",
      "email",
      "city",
      "availability",
      "motivation"
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (updateData.email) {
      updateData.email = updateData.email.toLowerCase().trim();
    }

    const volunteer = await Volunteer.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    res.json({
      message: "Volunteer updated successfully",
      data: volunteer
    });

  } catch (error) {
    res.status(error.name === "ValidationError" || error.name === "CastError" ? 400 : 500)
      .json({ message: "Could not update volunteer" });
  }
});

// DELETE VOLUNTEER
router.delete("/volunteers/:id", adminAuth, async (req, res) => {
  try {
    const volunteer = await Volunteer.findByIdAndDelete(req.params.id);

    if (!volunteer) {
      return res.status(404).json({ message: "Volunteer not found" });
    }

    res.json({ message: "Volunteer deleted successfully" });

  } catch (error) {
    res.status(error.name === "CastError" ? 400 : 500)
      .json({ message: "Could not delete volunteer" });
  }
});


// ===============================
// EDIT DONATION
// ===============================
router.patch("/donations/:id", adminAuth, async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "foodType",
      "quantity",
      "pickupLocation"
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    const donation = await Donor.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }

    res.json({
      message: "Donation updated successfully",
      data: donation
    });

  } catch (error) {
    res.status(error.name === "ValidationError" || error.name === "CastError" ? 400 : 500)
      .json({ message: "Could not update donation" });
  }
});

// DELETE DONATION
router.delete("/donations/:id", adminAuth, async (req, res) => {
  try {
    const donation = await Donor.findByIdAndDelete(req.params.id);

    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }

    res.json({ message: "Donation deleted successfully" });

  } catch (error) {
    res.status(error.name === "CastError" ? 400 : 500)
      .json({ message: "Could not delete donation" });
  }
});

// Volunteers list
router.get("/volunteers", adminAuth, async (req, res) => {
  try {
    const volunteers = await Volunteer.find().sort({ createdAt: -1 });
    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ message: "Could not load volunteers" });
  }
});

// Donations list
router.get("/donations", adminAuth, async (req, res) => {
  try {
    const donations = await Donor.find().sort({ createdAt: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: "Could not load donations" });
  }
});

//Donation Status Update
router.patch("/donations/:id/status", adminAuth, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Accepted", "Completed"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const donation = await Donor.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!donation) {
      return res.status(404).json({ message: "Donation not found" });
    }

    res.json({
      message: "Donation status updated",
      data: donation
    });
  } catch (error) {
    res.status(500).json({ message: "Could not update donation status" });
  }
});

// Contact messages / complaints
router.get("/complaints", adminAuth, async (req, res) => {
  try {
    const complaints = await Complaint.find().sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: "Could not load messages" });
  }
});

//Complaint Status Update
router.patch("/complaints/:id/status", adminAuth, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["Pending", "Resolved"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const complaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!complaint) {
      return res.status(404).json({ message: "Message not found" });
    }

    res.json({
      message: "Message status updated",
      data: complaint
    });
  } catch (error) {
    res.status(500).json({ message: "Could not update message status" });
  }
});

// Admin Logout
router.post("/logout", (req, res) => {
  res.clearCookie("adminToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax"
  });

  res.json({ message: "Logged out successfully" });
});

module.exports = router;
