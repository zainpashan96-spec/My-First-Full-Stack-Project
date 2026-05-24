import jwt from "jsonwebtoken"
import secretKey from "../config/jwtConfig.js"

export const tokenAuthentication = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    res.status(400).json({ message: "unauthorized: Missing token!" })
  }

  const [bearer, token] = authHeader.split(" ");

  if (bearer !== "Bearer" || !token) {
    return res.status(400).json({ message: "Unauthorized: Invalid token format" });
  }

  jwt.verify(token, secretKey, (err, user) => {
    if (err) {
      res.status(400).json({ message: "Forbiden: Invalid token" })
    }
    req.user = user;
    next();
  })
}

export function verifyToken(token) {
  return jwt.verify(token, secretKey);
}