import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const connectToInstance = await mongoose.connect(process.env.MONGODB_URI);
    console.log("connected to MongoDB successfully");
  } catch (error) {
    console.log("error while connecting to MongoDB", error.message);
  }
};

export default connectDB;
