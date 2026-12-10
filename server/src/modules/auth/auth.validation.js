import Joi from "joi";

export const signupSchema = Joi.object({
  name: Joi.string().trim().min(1).max(100).required().messages({
    "string.empty": "Name is required",
    "any.required": "Name is required",
  }),
  username: Joi.string()
    .trim()
    .lowercase()
    .pattern(/^[a-z0-9_]{3,30}$/)
    .required()
    .messages({
      "string.pattern.base": "Username must be 3-30 lowercase letters, numbers, or underscores",
      "string.empty": "Username is required",
      "any.required": "Username is required",
    }),
  email: Joi.string().trim().lowercase().email().required().messages({
    "string.email": "Invalid email address",
    "string.empty": "Email is required",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(12).max(128).required().messages({
    "string.min": "Password must be between 12 and 128 characters",
    "string.max": "Password must be between 12 and 128 characters",
    "string.empty": "Password is required",
    "any.required": "Password is required",
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required().messages({
    "string.email": "Invalid email address",
    "string.empty": "Email is required",
    "any.required": "Email is required",
  }),
  password: Joi.string().required().messages({
    "string.empty": "Password is required",
    "any.required": "Password is required",
  }),
});

export const forgotPasswordSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required().messages({
    "string.email": "Invalid email address",
    "string.empty": "Email is required",
    "any.required": "Email is required",
  }),
});

export const resetPasswordSchema = Joi.object({
  token: Joi.string().trim().required().messages({
    "string.empty": "Reset token is required",
    "any.required": "Reset token is required",
  }),
  password: Joi.string().min(12).max(128).required().messages({
    "string.min": "Password must be between 12 and 128 characters",
    "string.max": "Password must be between 12 and 128 characters",
    "string.empty": "Password is required",
    "any.required": "Password is required",
  }),
});

