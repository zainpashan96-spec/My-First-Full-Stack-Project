import secretKey from "../config/jwtConfig.js";
import jwt from "jsonwebtoken"

export const generateToken = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
  }
  return jwt.sign(payload, secretKey, { expiresIn: "1h" })
}
