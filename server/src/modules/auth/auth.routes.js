import { Router } from "express";
import { authLimiter } from "../../middlewares/rateLimits.js";
import { issueCsrfToken } from "../../middlewares/csrf.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { signupSchema, loginSchema } from "./auth.validation.js";
import {
    loginHandler,
    logoutHandler,
    signupHandler,
} from "./auth.controller.js"

import { refreshTokenHandler } from "./authRefresh.controller.js";

const router = Router();

router.post("/refresh-token", authLimiter, refreshTokenHandler);
router.get("/csrf-token", issueCsrfToken);
router.post("/signup", authLimiter, validate(signupSchema), signupHandler);
router.post("/login", authLimiter, validate(loginSchema), loginHandler);
router.post("/logout", logoutHandler);


export default router; 