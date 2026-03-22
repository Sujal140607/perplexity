import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken"
import { sendEmail } from "../services/mail.service.js";


export async function register(req, res) {
  const { username, email, password } = req.body

  const isUserAlreadyExists = await userModel.findOne({
    $or: [
      {email},
      {username}
    ]
  })

  if(isUserAlreadyExists){
    return res.status(400).json({
      message: "User with this email is already exists",
      success: false,
      err: "User already exists"
    })
  }

  const user = await userModel.create({username, email, password})

  await sendEmail({
    to: email,
    subject: "welcome to perplexity!",
    html: `<p>Hi ${username},</p>
    <p>Thank you for registering at <strong>Perplexity</strong>. we're excited to have you on board!</p>
    <p>Best Regards,<br>The Perplexity Team</p>`
  })

  res.status(200).json({
    message: "user registered successfully",
    success: true,
    user: {
      id: user._id,
      username: user.username,
      email: user.email
    }
  })
}