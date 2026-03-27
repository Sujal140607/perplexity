import {body, validationResult } from "express-validator";

export function validate(req, res, next) {
  const errors = validationResult(req)
  if (!errors.isEmpty()){
    return res.status(400).json({errors:errors.array()})
  }
  next()
}

export const registerValidator = [
  body("username")
    .trim()
    .notEmpty().withMessage("User is required")
    .isLength({ min:3, max:30 }).withMessage("username must be between 3 to 30 characters")
    .matches(/^[a-zA-Z0-9_]+$/).withMessage("Username can only contain letter, number and underscores"),

  body("email")
    .trim()
    .notEmpty().withMessage("email is required")
    .isEmail().withMessage("Please provide a valid email"),

  body("password")
    .notEmpty().withMessage("Password is required")
    .isLength({min:6}).withMessage("password must be at least 6 charaters"),

  validate
]

export const loginValidator = [
  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("please provide a valid email"),

  body("password")
    .notEmpty().withMessage("password is required"),
    
  validate
]