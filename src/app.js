import express from "express";
import morgan from "morgan";
import userRouter from "./routes/user.route.js";
import cookieParser from "cookie-parser";

const app = express();

//parse incoming json to js objects
app.use(express.json());

//add logger functionality
app.use(morgan("dev"));

//add cookie-parser functionality to the express app
app.use(cookieParser());

//route declaration
app.use("/api/v1/users", userRouter);

//example url http://localhost:4000/api/v1/users/register

export default app;
