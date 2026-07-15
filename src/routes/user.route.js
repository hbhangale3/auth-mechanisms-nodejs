import { Router } from "express";
import { registerUser, getMe } from "../controller/user.controller.js";

const userRouter = Router();

userRouter.post("/register", registerUser);
userRouter.post("/getme", getMe);

export default userRouter;
