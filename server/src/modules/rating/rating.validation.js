import Joi from "joi";
import { objectIdSchema } from "../../utils/commonValidations.js";

export const ratePostParamSchema = Joi.object({
  postId: objectIdSchema.required().messages({
    "any.invalid": "Invalid post ID",
  }),
});

export const ratePostBodySchema = Joi.object({
  score: Joi.number().integer().min(1).max(10).required().messages({
    "number.base": "Score must be an integer between 1 and 10",
    "number.integer": "Score must be an integer between 1 and 10",
    "number.min": "Score must be an integer between 1 and 10",
    "number.max": "Score must be an integer between 1 and 10",
    "any.required": "Score must be an integer between 1 and 10",
  }),
});
