const asyncHandler = require('express-async-handler');
const User = require("../models/userModel");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
//@desc Register a user
//@route POST /api/users/register
//@access public
exports.registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body; 
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory!");
  }
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists!");
  }

  //hash password
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name: name,
    email,
    password: hashedPassword,
  });
  if (!user) {
    res.status(400);
    throw new Error("User data is not valid");
  }else{
    res.status(201).json({ message: "User created successfully", userId: user._id });
  }
  res.json({ message: 'User registered successfully' });
});

//@desc Login a user
//@route POST /api/users/login
//@access public
exports.loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("All fields are mandatory!");
  }

  const user = await User.findOne({ email });
  //compare password with hashed password
  if(user || (await bcrypt.compare(password, user.password))){
    const accessToken = jwt.sign(
      {user: {
        name: user.name,
        email: user.email,
        id: user.id,
      }},
      process.env.ACCESS_TOKEN_SECRET,
      {expiresIn: "15m"}
    );
    res.status(200).json({ accessToken });//trả về token cho client
  }else{
    res.status(401);
    throw new Error("Email or password is not valid");
  }
  res.json({ message: 'User logged in successfully' });
});

//@desc Get current user
//@route GET /api/users/current
//@access private
exports.getCurrentUser = asyncHandler(async (req, res) => {
  res.status(200).json(req.user);
});

// module.exports = {registerUser, loginUser, getCurrentUser};