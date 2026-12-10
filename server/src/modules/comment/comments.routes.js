import { Router } from "express";
import {
  verifyAccessToken,
  optionalVerifyAccessToken,
} from "../../middlewares/verifyAccessToken.middleware.js";
import { toggleLikeComment } from "../like/likes.controller.js";
import {
  addComment,
  replyToComment,
  editComment,
  deleteComment,
  getComments,
  getReplies,
} from "./comments.controller.js";
import { isCommentAuthor } from "../../middlewares/isCommentAuthor.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import {
  commentBodySchema,
  replyBodySchema,
  commentIdParamSchema,
  commentPostParamSchema,
} from "./comment.validation.js";
import multer from "multer";

const upload = multer();
const router = Router({ mergeParams: true });

router
  .route("/")
  .get(optionalVerifyAccessToken, validate(commentPostParamSchema, "params"), getComments)
  .post(
    verifyAccessToken,
    upload.none(),
    validate(commentPostParamSchema, "params"),
    validate(commentBodySchema, "body"),
    addComment
  );

router
  .route("/:commentId/replies")
  .get(optionalVerifyAccessToken, validate(commentIdParamSchema, "params"), getReplies)
  .post(
    verifyAccessToken,
    upload.none(),
    validate(commentIdParamSchema, "params"),
    validate(replyBodySchema, "body"),
    replyToComment
  );

router
  .route("/:commentId")
  .patch(
    verifyAccessToken,
    validate(commentIdParamSchema, "params"),
    isCommentAuthor,
    upload.none(),
    validate(commentBodySchema, "body"),
    editComment
  )
  .delete(
    verifyAccessToken,
    validate(commentIdParamSchema, "params"),
    isCommentAuthor,
    deleteComment
  );

router
  .route("/:commentId/like")
  .post(
    verifyAccessToken,
    validate(commentIdParamSchema, "params"),
    toggleLikeComment
  );

export default router;