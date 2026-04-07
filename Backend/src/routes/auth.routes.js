import { Router } from "express"
import { register,verifyEmail,login, getMe } from "../controller/auth.controller.js"
import { registerValidator,loginValidator } from "../middleware/auth.validation.js"
import { authUser } from "../middleware/auth.middleware.js"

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
 * - Get Current logged in user
 * - GET /api/auth/me
 * - user must be logged in
 */
authRouter.get("/me", authUser, authUser, getMe)

/**
 * - Verify email for new user.
 * - GET /api/auth/verify-email
 * - all user have to verify.
 */
authRouter.get("/verify-email",verifyEmail)

export default authRouter