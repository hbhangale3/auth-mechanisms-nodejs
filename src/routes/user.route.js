import { Router } from "express";
import { registerUser, getMe, refresh } from "../controller/user.controller.js";

const userRouter = Router();

userRouter.post("/register", registerUser);
userRouter.post("/getme", getMe);
userRouter.get("/refresh", refresh);

export default userRouter;
