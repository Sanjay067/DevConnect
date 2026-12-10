import { Router } from "express";
import { optionalVerifyAccessToken } from "../../middlewares/verifyAccessToken.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { paginationQuerySchema } from "../../utils/commonValidations.js";
import { getFeed } from "./feed.controller.js";

const router = Router();

router.get("/", optionalVerifyAccessToken, validate(paginationQuerySchema, "query"), getFeed);

export default router;
