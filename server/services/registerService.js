import AuthUser from "../models/AuthModel.js"
import bcrypt from "bcrypt"

export const createUser = async (userData) => {
  let { name, email, password } = userData;

  let hasedPassword = await bcrypt.hash(password, 10);

  password = hasedPassword

  const createUser = new AuthUser({
    name,
    email,
    password,
  })

  const savedUser = await createUser.save();
  return savedUser;
}