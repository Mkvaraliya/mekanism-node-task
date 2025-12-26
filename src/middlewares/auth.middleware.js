import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import throwError from "../utils/throwError.js";

const protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if(!authHeader?.startsWith("Bearer")) {
        throwError(401, "Token Missing");
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
        next();
    } catch {
        throwError(401, "Invalid or expired token");
    }
};

export default protect;