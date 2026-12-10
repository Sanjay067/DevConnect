import Joi from "joi";
import { objectIdSchema } from "../../utils/commonValidations.js";

export const postIdParamSchema = Joi.object({
  postId: objectIdSchema.required().messages({
    "any.invalid": "Invalid Post ID",
  }),
});

export const userPostsParamSchema = Joi.object({
  userId: objectIdSchema.required().messages({
    "any.invalid": "Invalid user ID",
  }),
});

export const createPostSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200).required().messages({
    "string.empty": "Post title is required",
    "any.required": "Post title is required",
  }),
  shortDescription: Joi.string().max(500).allow("", null),
  content: Joi.alternatives().try(Joi.object(), Joi.string().min(1)).required().messages({
    "any.required": "Valid content is required",
  }),
  links: Joi.alternatives().try(Joi.array(), Joi.string().allow("")),
  techStack: Joi.alternatives().try(Joi.array(), Joi.string().allow("")),
  lookingForContributors: Joi.alternatives().try(Joi.boolean(), Joi.string().allow("")),
}).unknown(true);

export const editPostSchema = Joi.object({
  title: Joi.string().trim().min(1).max(200).messages({
    "string.empty": "Post title is required",
  }),
  shortDescription: Joi.string().max(500).allow("", null),
  content: Joi.alternatives().try(Joi.object(), Joi.string().min(1)),
  existingMedia: Joi.alternatives().try(Joi.array(), Joi.string().allow("")),
  links: Joi.alternatives().try(Joi.array(), Joi.string().allow("")),
  techStack: Joi.alternatives().try(Joi.array(), Joi.string().allow("")),
  lookingForContributors: Joi.alternatives().try(Joi.boolean(), Joi.string().allow("")),
}).unknown(true);
