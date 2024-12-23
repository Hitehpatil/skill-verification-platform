
//works for only normal user
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs"); // Ensure bcrypt is imported

// Define the User schema
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  phone: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  isAdmin: {
    type: Boolean,
    default: false,
  },
});

// Secure the password with bcryptjs
userSchema.pre('save', async function (next) {
  const user = this;
  if (user.isModified('password')) {
    try {
      const saltRound = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, saltRound);
    } catch (error) {
      return next(error);
    }
  }
  next();
});






// JSON Web Token generation
userSchema.methods.generateToken = function() {
  try {
    return jwt.sign(
      {
        userId: this._id, // use _id instead of user
        email: this.email,
        isAdmin: this.isAdmin,
      },
      process.env.JWT_SECRET_KEY, // Ensure the environment variable is correct
      { expiresIn: '7d' }
    );
  } catch (error) {
    console.error("JWT Error:", error);
  }
};

// Define the model or the collection name
const User = mongoose.model("users", userSchema);

module.exports = User;


// //working code
// // user-model.js
// const mongoose = require("mongoose");
// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcryptjs");

// const userSchema = new mongoose.Schema({
//   username: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     trim: true,
//     lowercase: true
//   },
//   phone: {
//     type: String,
//     required: true
//   },
//   password: {
//     type: String,
//     required: true
//   },
//   isAdmin: {
//     type: Boolean,
//     default: false
//   }
// });

// userSchema.pre('save', async function(next) {
//   if (this.isModified('password')) {
//     try {
//       const salt = await bcrypt.genSalt(10);
//       this.password = await bcrypt.hash(this.password, salt);
//     } catch (error) {
//       return next(error);
//     }
//   }
//   next();
// });

// userSchema.methods.generateToken = function() {
//   return jwt.sign(
//     {
//       userId: this._id,
//       email: this.email,
//       isAdmin: this.isAdmin
//     },
//     process.env.JWT_SECRET_KEY,
//     { expiresIn: '7d' }
//   );
// };

// userSchema.methods.comparePassword = async function(candidatePassword) {
//   return await bcrypt.compare(candidatePassword, this.password);
// };

// const User = mongoose.model("User", userSchema);
// module.exports = User;