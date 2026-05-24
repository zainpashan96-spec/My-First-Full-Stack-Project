import express from "express"
import { create, getUsers, getUserById, updateUser, deleteUser } from "../controllers/UserController.js";

const route = express.Router();

route.post("/user", create);
route.get("/users", getUsers);
route.get("/user/:id", getUserById);
route.put("/update/user/:id", updateUser);
route.delete("/delete/user/:id", deleteUser);


export default route;