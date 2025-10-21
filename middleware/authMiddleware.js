import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { User } from "../models/index.js";
dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret_in_production";

export const authMiddleware = (roles = []) => {
  // roles can be a single role or an array of roles
  if (typeof roles === "string") roles = [roles];

  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader) return res.status(401).json({ message: "Missing token" });
      const token = authHeader.split(" ")[1];
      if (!token) return res.status(401).json({ message: "Invalid token format" });

      const payload = jwt.verify(token, JWT_SECRET);
      const user = await User.findByPk(payload.id);
      if (!user) return res.status(401).json({ message: "User not found" });

      if (roles.length && !roles.includes(user.role)) {
        return res.status(403).json({ message: "Forbidden: insufficient role" });
      }

      req.user = user;
      next();
    } catch (err) {
      return res.status(401).json({ message: "Unauthorized", error: err.message });
    }
  };
};
