import Joi from "joi";
import mongoose from "mongoose";

export const objectIdValidator = (value, helpers) => {
  if (!mongoose.Types.ObjectId.isValid(value)) {
    return helpers.error("any.invalid");
  }
  return value;
};

export const objectIdSchema = Joi.string()
  .custom(objectIdValidator, "MongoDB ObjectId validation")
  .messages({
    "any.invalid": "Invalid ID format",
  });

export const paginationQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(50).default(20),
});
