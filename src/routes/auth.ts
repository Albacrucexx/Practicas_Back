import { Router } from "express";
import { getDB } from "../mongo";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


const router = Router();

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const user = await getDB().collection("users").findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // *** Generar token ***
    const token = jwt.sign(
      { id: user._id, email: user.email },
      "supersecreto123",
      { expiresIn: "2h" }
    );

    return res.status(200).json({ token });
  } catch (err) {
    return res.status(500).json({ message: "Server error", error: err });
  }
});
export default router;
