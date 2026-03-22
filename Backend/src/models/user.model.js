import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs"
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        trim: true,
        unique: true,
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password:{
        type: String,
        required: true,
        minlength: 8,
    },
    isVerified: {
        type: Boolean,
        default: false,
    }, 
},{timestamps: true})

userSchema.pre('save', async function () {
    if (!this.isModified("password")) return next()
    this.password = await bcrypt.hash(this.password, 10)
})

userSchema.method.comparePassword = function(candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password)
}

const userModel = mongoose.model("User",userSchema)

export default userModel