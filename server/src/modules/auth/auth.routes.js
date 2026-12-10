import { Router } from "express";
import { authLimiter, passwordResetLimiter } from "../../middlewares/rateLimits.js";
import { issueCsrfToken } from "../../middlewares/csrf.middleware.js";
import { validate } from "../../middlewares/validate.middleware.js";
import { signupSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from "./auth.validation.js";
import {
    forgotPasswordHandler,
    loginHandler,
    logoutHandler,
    resetPasswordHandler,
    signupHandler,
} from "./auth.controller.js";

import { refreshTokenHandler } from "./authRefresh.controller.js";

const router = Router();

router.post("/refresh-token", authLimiter, refreshTokenHandler);
router.get("/csrf-token", issueCsrfToken);
router.post("/signup", authLimiter, validate(signupSchema), signupHandler);
router.post("/login", authLimiter, validate(loginSchema), loginHandler);
router.post("/logout", logoutHandler);
router.post("/forgot-password", passwordResetLimiter, validate(forgotPasswordSchema), forgotPasswordHandler);
router.post("/reset-password", passwordResetLimiter, validate(resetPasswordSchema), resetPasswordHandler);

export default router;