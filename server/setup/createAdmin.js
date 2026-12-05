
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../Model/AdminModel");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    const email = process.env.ADMIN_EMAIL;
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
      throw new Error("Admin credentials are missing in .env");
    }

    const existingAdmin = await Admin.findOne();

    if (existingAdmin) {
      console.log("An Admin account already exists.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await Admin.create({
      email,
      password: hashedPassword
    });

    console.log("Admin account created successfully!");

  } catch (error) {
    console.error("Admin setup error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
