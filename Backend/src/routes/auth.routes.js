import { Router } from "express"
import { register } from "../controller/auth.controller.js"
import { registerValidator } from "../middleware/auth.validation.js"

const authRouter = Router();

/**
 * - Register API for the new User.
 * - POST /api/auth/register
 * - public access
 */
authRouter.post("/register", registerValidator, register)

export default authRouter