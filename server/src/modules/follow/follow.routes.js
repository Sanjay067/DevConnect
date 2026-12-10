import { Router } from "express";
import { verifyAccessToken } from "../../middlewares/verifyAccessToken.middleware.js";
import { followUser, unfollowUser, getFollowers, getFollowing } from "./follow.controller.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { followingIdParamSchema, userIdParamSchema } from "./follow.validation.js";

const router = Router();

router.post(
  "/:followingId",
  verifyAccessToken,
  validate(followingIdParamSchema, "params"),
  followUser
);

router.delete(
  "/:followingId",
  verifyAccessToken,
  validate(followingIdParamSchema, "params"),
  unfollowUser
);

router.get(
  "/:userId/followers",
  verifyAccessToken,
  validate(userIdParamSchema, "params"),
  getFollowers
);

router.get(
  "/:userId/following",
  verifyAccessToken,
  validate(userIdParamSchema, "params"),
  getFollowing
);

export default router;
