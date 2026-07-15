import User from "../model/user.model.js";
import jwt from "jsonwebtoken";

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  //as all fields are required
  if (!username || !email || !password) {
    res.status(400).json({
      message: "All fields are required",
    });
  }
  //another validation if a user with email and username already exists or not
  //here the $or query basically means findOne either using email or username
  const isAlreadyRegistered = await User.findOne({
    $or: [{ email }, { username }],
  });
  //status 409 meaning conflict
  if (isAlreadyRegistered) {
    res.status(409).json({
      message: "username/email not unique",
    });
  }
  try {
    //we will hash our password and not store direct string password in db
    //we can use bcrypt or crypto anything works goto models where I will create a middleware to do the same
    const newUser = await User.create({
      username: username,
      email: email,
      password: password,
    });

    const token = jwt.sign(
      {
        id: newUser._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "3h",
      },
    );

    res.status(201).json({
      message: "new user created successfully",
      user: {
        username: newUser.username,
        email: newUser.email,
      },
      token,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const getMe = async (req, res) => {
  const token = req.headers.authorization?.split(" ")[1];

  //if there is no token return error
  if (!token) {
    res.status(401).json({
      message: "token not found",
    });
  }

  //decode the token to get the information
  const decode = jwt.verify(token, process.env.JWT_SECRET);

  //console.log(decode);

  try {
    const user = await User.findById(decode.id);

    res.status(200).json({
      message: "user details fetched successfully",
      user: {
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export { registerUser, getMe };
