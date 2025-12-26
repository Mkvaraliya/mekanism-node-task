import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import sendResponse from "../utils/apiResponse.js";
import throwError from "../utils/throwError.js";

const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRY }
  );
};


export const register = async (req, res) => {
    const {name, email, password, role} = req.body;

    const exists = await User.findOne({ email });
    if(exists) throwError(400, "Email already exists!");

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
        name,
        email,
        password: hashedPassword,
        role,
    });

    sendResponse(res, 201, "User registered successfully");
};

export const login = async (req, res) => {
    const {email, password} = req.body;

    const user = await User.findOne({ email }).select("+password");
    if(!user) throwError(401, "Invalid Credenials!");

    const match = await bcrypt.compare(password, user.password);
    if(!match) throwError(401, "Invalid Credentials");

    const token = generateToken(user._id);
    const role= user.role;

    sendResponse(res, 200, "Login Successful", {token,role});
}