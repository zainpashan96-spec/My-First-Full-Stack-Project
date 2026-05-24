import { generateToken } from "../utils/jwtUtils.js";
import AuthUser from "../models/AuthModel.js";
import bcrypt from "bcrypt";
import { verifyToken } from "../utils/authMiddleware.js";

export const loginUser = async (email, password) => {
  try {
    const UserExist = await AuthUser.findOne({ email })

    if (!UserExist) {
      throw new Error("User not found");
    }

    const isPasswordValid = await bcrypt.compare(password, UserExist.password);

    if (!isPasswordValid) {
      throw new Error("incorrect password");
    }

    const token = generateToken(UserExist);
    return token;
  } catch (error) {
    throw new Error("invalid credentials");
  }
}

export const refreshAccessToken = async (oldToken) => {
  const decodedToken = await verifyToken(oldToken);
  const userExist = await AuthUser.findById(decodedToken._id);

  if (!userExist) {
    throw new Error("User Not Found");
  }

  const newToken = generateToken(userExist);
  return newToken;
}