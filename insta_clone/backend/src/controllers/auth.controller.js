const userModel = require("../models/user.model");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const bcrypt = require('bcryptjs')


const registerController =  async (req, res) => {
  const { email, username, password, bio, profileImage } = req.body;

  //   const isUserExistByEmail = await userModel.findOne({ email });
  //   if (isUserExistByEmail) {
  //     return res.status(409).json({
  //       message: "User already exist",
  //     });
  //   }   longe repetive code
  //   const isUserExistByUsername = await userModel.findOne({ username });

  //   if (isUserExistByUsername) {
  //     return res.status(409).json({
  //       message: "User already exist by this username :"+username,
  //     });
  //   }
  const isUserExistByEmail = await userModel.findOne({
    $or: [{ email }, { username }],
  });
  if (isUserExistByEmail) {
    return res.status(409).json({
      message:
        "User already exist" +
        (isUserExistByEmail.email == email
          ? "Email already exist"
          : "Username already exist"),
    });
  }

  // const hashPass = crypto.createHash("sha256").update(password).digest("hex");
  const saltRounds = 4
  const hashPassword = await bcrypt.hash(password,saltRounds)

  const saveUser = await userModel.create({
    email,
    username,
    profileImage,
    bio,
    password: hashPassword,
  });

  const token = jwt.sign({ id: saveUser._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "1d",
  });
  //token -- 1 user data should be there  || 2 data should be unique

  console.log(token);
  res.cookie("token", token);

  res.status(201).json({
    message: "User Register sucessfully",
    user: {
      email: saveUser.email,
      username: saveUser.username,
    },
  });
}


const loginController = async (req, res) => {

  const { username, email, password } = req.body;
  const isUserExist = await userModel.findOne({
    $or: [
      {
        // condition 111111111
        // username : undefine   ---- will come so it will search on behalf of other
        username,
      },
      {
        // condition 22222222
        email,
      },
    ],
  });

  if (!isUserExist) {
    return res.status(400).json({
      message: `User not found`,
    });
  }

  const varifyPassword = await bcrypt.compare(password, isUserExist.password)
     
  if (!varifyPassword) {
    return res.status(401).json({
      message: `Invalid pasword , unauthorized`,
    });
  }

  const token = jwt.sign({ id: isUserExist._id }, process.env.JWT_SECRET_KEY, {
    expiresIn: "1d",
  });

  res.cookie("token", token);

  res.status(201).json({
    message: "User login sucessfully",
    user: {
      email: isUserExist.email,
      username: isUserExist.username,
      bio: isUserExist.bio,
    },
  });
};


module.exports = { registerController, loginController}