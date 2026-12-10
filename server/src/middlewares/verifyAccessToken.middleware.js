import jwt from "jsonwebtoken";
import User from "../modules/user/users.model.js";

async function resolveUserFromRequest(req) {
  const accessToken = req.cookies?.accessToken;
  if (!accessToken) return null;

  const decoded = jwt.verify(accessToken, process.env.JWT_ACCESS_TOKEN);
  const user = await User.findById(decoded.userId);
  return user || null;
}

export const verifyAccessToken = async (req, res, next) => {
  try {
    const accessToken = req.cookies?.accessToken;
    if (!accessToken) return res.status(401).json({ message: "Unauthorized" });

    const user = await resolveUserFromRequest(req);
    if (!user) return res.status(401).json({ message: "User doesn't exist" });

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
};

/**
 * Attaches `req.user` when a valid accessToken cookie is present, or sets
 * `req.user = null` so public read-only routes can serve guest visitors.
 */
export const optionalVerifyAccessToken = async (req, _res, next) => {
  try {
    req.user = await resolveUserFromRequest(req);
  } catch {
    req.user = null;
  }
  next();
};
