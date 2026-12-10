import Joi from "joi";
import { objectIdSchema } from "../../utils/commonValidations.js";

export const commentPostParamSchema = Joi.object({
  postId: objectIdSchema.required().messages({
    "any.invalid": "Invalid Post ID",
  }),
});

export const commentIdParamSchema = Joi.object({
  postId: objectIdSchema.optional(),
  commentId: objectIdSchema.required().messages({
    "any.invalid": "Invalid ID format",
  }),
});

export const commentBodySchema = Joi.object({
  body: Joi.string().trim().min(1).max(2000).required().messages({
    "string.empty": "Comment body is required",
    "any.required": "Comment body is required",
  }),
});

export const replyBodySchema = Joi.object({
  body: Joi.string().trim().min(1).max(2000).required().messages({
    "string.empty": "Reply body is required",
    "any.required": "Reply body is required",
  }),
});
