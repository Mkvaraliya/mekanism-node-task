import throwError from "../utils/throwError.js";

const authorize = (role) => (req, res, next) => {
    if(req.user.role != role) {
        throwError(403, "Access Denied!");
    }
    next();
}

export default authorize;