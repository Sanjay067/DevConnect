import User from "../user/users.model.js";
import {
  accessCookieOptions,
  clearAuthCookieOptions,
  clearCsrfCookieOptions,
  refreshCookieOptions,
} from "../../utils/cookieOptions.js";

import mongoose from "mongoose";
import bcrypt from "bcrypt";
import Profile from "../user/profile.model.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { asyncHandler } from "../../utils/asyncHandler.js";
import { sendPasswordResetEmail } from "../../utils/emailService.js";

const hashRefreshToken = (token) =>
  crypto.createHash("sha256").update(token).digest("hex");

const createTokens = (userId) => {
  return {
    accessToken: jwt.sign({ userId }, process.env.JWT_ACCESS_TOKEN, { expiresIn: "60m" }),
    refreshToken: jwt.sign({ userId }, process.env.JWT_REFRESH_TOKEN, { expiresIn: "7d" }),
  };
};

export const signupHandler = asyncHandler(async (req, res) => {

  const { name, username, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({ message: "User with this email already exists" });
  }

  const existingUsername = await User.findOne({ username });
  if (existingUsername) {
    return res.status(400).json({ message: "User with this username already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const newUser = new User({
      name,
      username,
      email,
      password: hashedPassword,
    });

    const { accessToken, refreshToken } = createTokens(newUser._id);
    newUser.refreshToken = hashRefreshToken(refreshToken);

    await newUser.save({ session });

    const profile = new Profile({ userId: newUser._id });
    await profile.save({ session });

    await session.commitTransaction();
    session.endSession();

    return res
      .cookie("accessToken", accessToken, accessCookieOptions())
      .cookie("refreshToken", refreshToken, refreshCookieOptions())
      .status(201)
      .json({
        message: "User Created Successfully",
        userName: newUser.username,
      });
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
});

export const loginHandler = asyncHandler(async (req, res) => {

  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "User doesn't exist" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Wrong password" });

  const { accessToken, refreshToken } = createTokens(user._id);
  user.refreshToken = hashRefreshToken(refreshToken);
  await user.save();

  return res
    .cookie("accessToken", accessToken, accessCookieOptions())
    .cookie("refreshToken", refreshToken, refreshCookieOptions())
    .status(200)
    .json({ message: "Login Successfully" });
});

export const logoutHandler = asyncHandler(async (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (refreshToken) {
    let user = null;
    try {
      const { userId } = jwt.verify(refreshToken, process.env.JWT_REFRESH_TOKEN);
      user = await User.findById(userId);
    } catch (_) {}

    if (user && user.refreshToken === hashRefreshToken(refreshToken)) {
      user.refreshToken = null;
      await user.save();
    }
  }

  return res
    .clearCookie("accessToken", clearAuthCookieOptions())
    .clearCookie("refreshToken", clearAuthCookieOptions())
    .clearCookie("csrfToken", clearCsrfCookieOptions())
    .status(200)
    .json({ message: "Log out successful" });
});

export const forgotPasswordHandler = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const normalizedEmail = String(email || "").trim().toLowerCase();

  const user = await User.findOne({ email: normalizedEmail });

  // Uniform response to prevent account enumeration
  if (user) {
    const rawToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(rawToken).digest("hex");

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 mins TTL
    await user.save();

    const clientOrigin = (process.env.CLIENT_ORIGIN || "http://localhost:3000")
      .split(",")[0]
      .trim()
      .replace(/\/+$/, "");
    const resetUrl = `${clientOrigin}/auth/reset-password?token=${rawToken}`;

    try {
      await sendPasswordResetEmail({
        toEmail: user.email,
        resetUrl,
        userName: user.name || user.username || "Developer",
      });
    } catch (mailErr) {
      console.error("[forgotPasswordHandler] Failed to dispatch reset email:", mailErr);
    }
  }

  return res.status(200).json({
    message: "If an account with that email exists, a password reset link has been sent.",
  });
});

export const resetPasswordHandler = asyncHandler(async (req, res) => {
  const { token, password } = req.body;

  if (!token) {
    return res.status(400).json({ message: "Reset token is required" });
  }

  const hashedToken = crypto.createHash("sha256").update(String(token).trim()).digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: new Date() },
  });

  if (!user) {
    return res.status(400).json({
      message: "Password reset link is invalid or has expired. Please request a new one.",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  user.password = hashedPassword;
  user.resetPasswordToken = null;
  user.resetPasswordExpires = null;
  // Invalidate any active refresh token to revoke existing sessions across all devices
  user.refreshToken = "";

  await user.save();

  return res.status(200).json({
    message: "Password reset successfully. You can now sign in with your new password.",
  });
});

