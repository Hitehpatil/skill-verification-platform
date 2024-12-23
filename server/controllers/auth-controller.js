
//normal works properly
//for normal users only
const User = require("../models/user-models");
const bcrypt = require("bcryptjs");
const { route } = require("../router/auth-router");

// Home Logic
const home = async (req, res) => {
  try {
    res.status(200).json({ msg: "Welcome to our home page" });
  } catch (error) {
    console.error(error);
  }
};


// User Registration Logic
const register = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;

    // Check if the email already exists
    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ msg: "Email already exists" });
    }

    // Hash the password before saving the user
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create and save the new user
    const userCreated = await User.create({
      username,
      email,
      phone,
      password: hashedPassword,
    });

    console.log("User Created:", userCreated); // Debugging line to ensure user creation

    // Send response with token and user ID
    res.status(201).json({
      user: userCreated,
      token: userCreated.generateToken(),
      userId: userCreated._id,
    });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ msg: "Server error" });
  }
};

//login logic


const login = async (req, res) => {
  try {
    const { email, password } = req.body;


    // Trim email to remove any whitespace
    const trimmedEmail = email.trim();

    // Find user by email (make sure email is case-sensitive)
    const userExist = await User.findOne({ email: trimmedEmail });
    if (!userExist) {
   
      return res.status(400).json({ message: "INVALID CREDENTIALS" });
    }

    console.log("User found:", userExist);

    // Check if the entered password matches the stored hashed password
    const isMatch =  bcrypt.compare(password, userExist.password);

   


    if (isMatch) {

      return res.status(200).json({
        message: "Login successful",
        user: userExist,
        token: userExist.generateToken(),
        userId: userExist._id,
      });

       return res.body({
  success: true,
  user:{
    id:user.id,
    username:user.username,
    email:user.email,
 
  }

 });
    } else {
      console.log("Password does not match.");
      return res.status(400).json({ message: "INVALID CREDENTIALS" });
    }
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ msg: "Server error in login" });
  }
};

//send the user data




// user logic to send data

const user = async(req ,res) =>{
try {
  const userData = req.user;
  console.log(userData);
  return res.status(200).json( { message: userData});
  res.status(200).json({msg:"hi user"} );
} catch (error) {
  console.log(`${error}`);
}

};

module.exports = { home, register, login   };





//works for admin only
// auth-controller.js
// const { Register } = require("client\src\pages\Register.jsx");
// const User = require("../models/user-models");
// const bcrypt = require("bcryptjs");
// const { route } = require("../router/auth-router");



// //home
// // Home Logic
// const home = async (req, res) => {
//   try {
//     res.status(200).json({ msg: "Welcome to our home page" });
//   } catch (error) {
//     console.error(error);
//   }
// };

// // Register logic
// // User Registration Logic
// const register = async (req, res) => {
//   try {
//     const { username, email, phone, password } = req.body;

//     // Check if the email already exists
//     const userExist = await User.findOne({ email });
//     if (userExist) {
//       return res.status(400).json({ msg: "Email already exists" });
//     }

//     // Hash the password before saving the user
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create and save the new user
//     const userCreated = await User.create({
//       username,
//       email,
//       phone,
//       password: hashedPassword,
//     });

//     console.log("User Created:", userCreated); // Debugging line to ensure user creation

//     // Send response with token and user ID
//     res.status(201).json({
//       user: userCreated,
//       token: userCreated.generateToken(),
//       userId: userCreated._id,
//     });
//   } catch (error) {
//     console.error("Registration Error:", error);
//     res.status(500).json({ msg: "Server error" });
//   }
// };


// //login 
// const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
    
//     const user = await User.findOne({ email: email.toLowerCase().trim() });
//     if (!user) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const isPasswordValid = await user.comparePassword(password);
//     if (!isPasswordValid) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const token = user.generateToken();
    
//     res.status(200).json({
//       message: "Login successful",
//       token,
//       user: {
//         id: user._id,
//         username: user.username,
//         email: user.email,
//         isAdmin: user.isAdmin
//       }
//     });
//   } catch (error) {
//     console.error("Login error:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// // Other auth controller methods...
// module.exports = { login , register , home };


