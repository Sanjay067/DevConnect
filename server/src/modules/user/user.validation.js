import Joi from "joi";
import { objectIdSchema } from "../../utils/commonValidations.js";

const safeUrlSchema = Joi.string()
  .trim()
  .uri({ scheme: ["http", "https"] })
  .allow("", null)
  .messages({
    "string.uriCustomScheme": "URL must use http or https",
    "string.uri": "Invalid URL format",
  });

export const userIdParamSchema = Joi.object({
  userId: objectIdSchema.required(),
});

export const updateUserSchema = Joi.object({
  name: Joi.string().trim().min(1).max(100),
  username: Joi.string().trim().lowercase().pattern(/^[a-z0-9_]{3,30}$/).messages({
    "string.pattern.base": "Username must be 3-30 lowercase letters, numbers, or underscores",
  }),
  email: Joi.string().trim().lowercase().email(),
  skills: Joi.alternatives().try(
    Joi.array().items(Joi.string().trim().max(50)).max(30),
    Joi.string().allow("")
  ),
  interests: Joi.alternatives().try(
    Joi.array().items(Joi.string().trim().max(50)).max(30),
    Joi.string().allow("")
  ),
});

export const updateProfileSchema = Joi.object({
  bio: Joi.string().max(1000).allow(""),
  headline: Joi.string().max(200).allow(""),
  location: Joi.string().max(100).allow(""),
  currentPosition: Joi.string().max(150).allow(""),
  bannerPicture: Joi.string().allow(""),
  skills: Joi.array().items(Joi.string().trim().max(50)).max(30),
  socialLinks: Joi.object({
    github: safeUrlSchema,
    linkedin: safeUrlSchema,
    portfolio: safeUrlSchema,
    twitter: safeUrlSchema,
  }).unknown(true),
  education: Joi.array().items(
    Joi.object({
      school: Joi.string().allow(""),
      degree: Joi.string().allow(""),
      fieldOfStudy: Joi.string().allow(""),
      from: Joi.alternatives().try(Joi.number(), Joi.string()).allow("", null),
      to: Joi.alternatives().try(Joi.number(), Joi.string()).allow("", null),
      current: Joi.boolean(),
    }).unknown(true)
  ),
  pastWork: Joi.array().items(
    Joi.object({
      company: Joi.string().allow(""),
      position: Joi.string().allow(""),
      description: Joi.string().allow(""),
      from: Joi.alternatives().try(Joi.number(), Joi.string()).allow("", null),
      to: Joi.alternatives().try(Joi.number(), Joi.string()).allow("", null),
      current: Joi.boolean(),
    }).unknown(true)
  ),
});

export const searchQuerySchema = Joi.object({
  q: Joi.string().trim().max(64).allow(""),
});
