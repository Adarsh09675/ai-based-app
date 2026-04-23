import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Please provide all fields" });
    }

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: "User already exists with this email" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ 
      name, 
      email, 
      password: hashed,
      role: role || "user" 
    });

    console.log(`New user registered: ${email} (${user.role})`);
    
    const userResponse = user.toObject();
    delete userResponse.password;

    res.status(201).json({ token: generateToken(user._id), user: userResponse });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Internal server error during registration", details: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(400).json({ message: "Invalid credentials" });

    const userResponse = user.toObject();
    delete userResponse.password;

    res.json({ token: generateToken(user._id), user: userResponse });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Internal server error during login", details: error.message });
  }
};
