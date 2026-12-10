import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../user/users.model.js";
import {
  accessCookieOptions,
  refreshCookieOptions,
  clearAuthCookieOptions,
} from "../../utils/cookieOptions.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

export const refreshTokenHandler = asyncHandler(async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.status(401).json({ message: "No refresh token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_TOKEN);

    const user = await User.findById(decoded.userId);

    if (!user) {
      return res
        .clearCookie("accessToken", clearAuthCookieOptions())
        .clearCookie("refreshToken", clearAuthCookieOptions())
        .status(401)
        .json({ message: "User not found" });
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    // Reuse detection: valid token signature and unexpired, but does NOT match the active token in DB.
    // Invalidate active session to protect against stolen token replays.
    if (!user.refreshToken || user.refreshToken !== tokenHash) {
      user.refreshToken = null;
      await user.save();

      return res
        .clearCookie("accessToken", clearAuthCookieOptions())
        .clearCookie("refreshToken", clearAuthCookieOptions())
        .status(403)
        .json({ message: "Session compromised: Refresh token reuse detected" });
    }

    const newAccessToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_ACCESS_TOKEN,
      { expiresIn: "60m" },
    );
    const newRefreshToken = jwt.sign(
      { userId: user._id },
      process.env.JWT_REFRESH_TOKEN,
      { expiresIn: "7d" },
    );
    user.refreshToken = crypto.createHash("sha256").update(newRefreshToken).digest("hex");
    await user.save();

    return res
      .cookie("accessToken", newAccessToken, accessCookieOptions())
      .cookie("refreshToken", newRefreshToken, refreshCookieOptions())
      .status(200)
      .json({ message: "Access token Refreshed" });
  } catch (error) {
    return res
      .clearCookie("accessToken", clearAuthCookieOptions())
      .clearCookie("refreshToken", clearAuthCookieOptions())
      .status(401)
      .json({ message: "Refresh token expired or invalid" });
  }
});
