import Joi from "joi";
import { objectIdSchema } from "../../utils/commonValidations.js";

export const peerIdParamSchema = Joi.object({
  peerId: objectIdSchema.required().messages({
    "any.invalid": "Invalid user id",
  }),
});

export const messageIdParamSchema = Joi.object({
  messageId: objectIdSchema.required().messages({
    "any.invalid": "Invalid message id",
  }),
});

export const sendMessageBodySchema = Joi.object({
  body: Joi.string().trim().min(1).max(2000).required().messages({
    "string.empty": "Message body is required",
    "string.max": "Message body cannot exceed 2000 characters",
    "any.required": "Message body is required",
  }),
});
