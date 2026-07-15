import express from "express";
import morgan from "morgan";
import userRouter from "./routes/user.route.js";

const app = express();

//parse incoming json to js objects
app.use(express.json());

//add logger functionality
app.use(morgan("dev"));

//route declaration
app.use("/api/v1/users", userRouter);

//example url http://localhost:4000/api/v1/users/register

export default app;
