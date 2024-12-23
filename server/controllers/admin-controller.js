//work for only normal user
const User = require("../models/user-models");
const FeedBack = require("../models/feedback-model");

//register data
const getAllUsers = async (req , res) =>{
try {
    const users =  await User.find();
    console.log(users);
    if(!User || users.length === 0){
    res.status(200).json({message:"no user is found"});

    }
    res.status(200).json(users);
} catch (error) {
    // next(error);
}

}


//feedback data
const getAllFeedback = async (req , res) =>{
    try {
      const feedback= await FeedBack.find();
    console.log(feedback); 
    if(!feedback || feedback.length === 0){
    res.status(200).json({message: " no feedback found"});

    }
    } catch (error) {
        console.log(error);
        
    }

}



module.exports ={ getAllUsers , getAllFeedback} ;

// const User = require("../models/user-models");
// const FeedBack = require("../models/feedback-model");

// const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find();
//     if (!users || users.length === 0) {
//       return res.status(404).json({ message: "No users found" });
//     }
//     res.status(200).json(users);
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// const getAllFeedback = async (req, res) => {
//   try {
//     const feedback = await FeedBack.find();
//     if (!feedback || feedback.length === 0) {
//       return res.status(404).json({ message: "No feedback found" });
//     }
//     res.status(200).json(feedback);
//   } catch (error) {
//     console.error("Error fetching feedback:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// module.exports = { getAllUsers, getAllFeedback };



// //working code
// // admin-controller.js
// const User = require("../models/user-models");
// const Feedback = require("../models/feedback-model");

// const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find({}, '-password');
    
//     if (!users || users.length === 0) {
//       return res.status(404).json({ message: "No users found" });
//     }
    
//     res.status(200).json(users);
//   } catch (error) {
//     console.error("Error fetching users:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// const getAllFeedback = async (req, res) => {
//   try {
//     const feedback = await Feedback.find();
    
//     if (!feedback || feedback.length === 0) {
//       return res.status(404).json({ message: "No feedback found" });
//     }
    
//     res.status(200).json(feedback);
//   } catch (error) {
//     console.error("Error fetching feedback:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

// module.exports = { getAllUsers, getAllFeedback };