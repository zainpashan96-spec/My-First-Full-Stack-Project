import express from "express"
import { login, UserRegister } from "../controllers/UserAuthController.js";
import { refreshTokenController } from "../controllers/UserAuthController.js";

const authRoute = express.Router();

authRoute.post("/signup", UserRegister);
authRoute.post("/login", login);
authRoute.post("/refresh-token", refreshTokenController);


export default authRoute;