import { Router } from "express";
import {
  verifyAccessToken,
  optionalVerifyAccessToken,
} from "../../middlewares/verifyAccessToken.middleware.js";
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
  optionalVerifyAccessToken,
  validate(userIdParamSchema, "params"),
  getFollowers
);

router.get(
  "/:userId/following",
  optionalVerifyAccessToken,
  validate(userIdParamSchema, "params"),
  getFollowing
);

export default router;
