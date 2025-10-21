import dotenv from "dotenv";
dotenv.config();
import bcrypt from "bcrypt";
import { sequelize, User } from "../models/index.js";

const run = async () => {
  try {
    await sequelize.sync({ force: true });
    const adminEmail = "iqbalnabi062@gmail.com";
    const adminPass = "123456789";
    const hash = await bcrypt.hash(adminPass, 10);
    const admin = await User.create({
      name: "Admin",
      email: adminEmail,
      passwordHash: hash,
      role: "admin"
    });

    console.log("Seeded admin:", admin.email);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

run();
