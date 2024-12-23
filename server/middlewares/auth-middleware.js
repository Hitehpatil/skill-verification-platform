
const jwt = require("jsonwebtoken");
const User = require("../models/user-models"); // Ensure User model is imported if used in database querying

const auth = async (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1]; // Extract token from Authorization header
  if (!token) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify token
    const userData = await User.findOne({ email: decoded.email }).select({ password: 0 }); // Retrieve user data
    req.token = token;
    req.user = userData;
    req.userId = userData._id;
    next();
  } catch (ex) {
    res.status(403).json({ message: "Invalid token." });
  }
};

module.exports = auth;




// // ..working code
// // auth-middleware.js
// const jwt = require('jsonwebtoken');
// const User = require('../models/user-models');

// const auth = async (req, res, next) => {
//   try {
//     const token = req.headers.authorization?.split(' ')[1];
    
//     if (!token) {
//       return res.status(401).json({ message: "Authentication required" });
//     }

//     const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
//     const user = await User.findById(decodedToken.userId);
    
//     if (!user) {
//       return res.status(401).json({ message: "User not found" });
//     }

//     req.user = user;
//     next();
//   } catch (error) {
//     res.status(401).json({ message: "Invalid token" });
//   }
// };

// module.exports = auth;




// // auth-middleware.js
// //working code
// const jwt = require('jsonwebtoken');
// const User = require('../models/user-models');

// const auth = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;
    
//     if (!authHeader || !authHeader.startsWith('Bearer ')) {
//       return res.status(401).json({ message: "No token provided" });
//     }

//     const token = authHeader.split(' ')[1];
    
//     if (!token) {
//       return res.status(401).json({ message: "Authentication required" });
//     }

//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
      
//       const user = await User.findById(decoded.userId);
//       if (!user) {
//         return res.status(401).json({ message: "User not found" });
//       }

//       req.user = user;
//       req.token = token;
//       next();
//     } catch (err) {
//       console.error('Token verification error:', err);
//       return res.status(401).json({ message: "Invalid token" });
//     }
//   } catch (error) {
//     console.error('Auth middleware error:', error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// module.exports = auth;