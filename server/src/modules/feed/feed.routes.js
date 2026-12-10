import { Router } from "express";
import { verifyAccessToken } from "../../middlewares/verifyAccessToken.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { paginationQuerySchema } from "../../utils/commonValidations.js";
import { getFeed } from "./feed.controller.js";

const router = Router();

router.get("/", verifyAccessToken, validate(paginationQuerySchema, "query"), getFeed);

export default router;
