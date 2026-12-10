import Joi from "joi";
import { objectIdSchema } from "../../utils/commonValidations.js";

export const followingIdParamSchema = Joi.object({
  followingId: objectIdSchema.required().messages({
    "any.invalid": "Invalid user ID format",
  }),
});

export const userIdParamSchema = Joi.object({
  userId: objectIdSchema.required().messages({
    "any.invalid": "Invalid user ID format",
  }),
});
