import { Router } from "express"
import { register,verifyEmail,login } from "../controller/auth.controller.js"
import { registerValidator,loginValidator } from "../middleware/auth.validation.js"

const authRouter = Router();

/**
 * - Register API for the new User.
 * - POST /api/auth/register
 * - public access
 */
authRouter.post("/register", registerValidator, register)

/**
 * - Login API for the user login.
 * - GET /api/auth/login
 * - user have to login for access
 */
authRouter.post("/login", loginValidator, login)

/**
 * - Verify email for new user.
 * - GET /api/auth/verify-email
 * - all user have to verify.
 */
authRouter.get("/verify-email",verifyEmail)

export default authRouter