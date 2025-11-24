const jwt = require("jsonwebtoken");
const JWT_SECRET = "random123";

function authMiddleware(req, res, next) {
    const token = req.headers.token;
    const { userId } = jwt.verify(token, JWT_SECRET);
    req.userId = userId;
    next()
}

module.exports = {
    authMiddleware: authMiddleware,
    JWT_SECRET
}