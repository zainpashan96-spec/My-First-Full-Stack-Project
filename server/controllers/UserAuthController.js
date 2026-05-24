import AuthUser from "../models/AuthModel.js"
import { createUser } from "../services/registerService.js"
import { loginUser } from "../services/loginService.js";
import { refreshAccessToken } from "../services/loginService.js";


export const UserRegister = async (req, res) => {
  try {
    const userData = req.body;
    let user = await createUser(userData);

    res.status(200).json({ user: user, message: "User created successfully" })
  } catch (error) {
    res.status(500).json({ errorMessage: error.message })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const token = await loginUser(email, password);

    res.status(200).json({ token: token });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message })
  }
}

export const refreshTokenController = async (req, res) => {
  try {
    const { token } = req.body;

    const newToken = await refreshAccessToken(token);

    res.status(200).json({ newToken: newToken });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message })
  }
}