import asyncHandler from "express-async-handler";
import userModel from "../models/userModel";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken";
import { LoginBody, RegisterBody } from "../validation/userSchemas";

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body as RegisterBody;

  // Validation
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please add all fields");
  }

  // Check if user already exists
  const userExists = await userModel.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  // Hash the password
  const salt = await bcrypt.genSalt(10);
  const passwordHash = await bcrypt.hash(password, salt);

  // Create the user
  const user = await userModel.create({
    name,
    email,
    passwordHash,
  });

  // Send response with token
  if (user) {
    res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id.toString()),
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body as LoginBody;

  // Find the user by email
  const user = await userModel.findOne({ email });

  // Check user and compare passwords
  if (user && (await bcrypt.compare(password, user.passwordHash))) {
    // Send response with token
    res.status(200).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id.toString()),
    });
  } else {
    res.status(400);
    throw new Error("Invalid credentials");
  }
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json(req.user);
});
