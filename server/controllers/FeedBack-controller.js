// const { response } = require("express");
// const FeedBack = require("../models/feedback-model");

// const feedBackForm = async(req ,res)=>{

//     try {
//        const FeedBack = req.body;
//        await FeedBack.create(response);
//        res.status(200).json("Message send successfully"); 
//     } catch (error) {
//         res.status(200).json("Message  not send successfully");   
//     }
// }
// module.exports = feedBackForm;
const FeedBack = require("../models/feedback-model");

const feedBackForm = async (req, res) => {
  try {
    await FeedBack.create(req.body);
    res.status(200).json("Message sent successfully");
  } catch (error) {
    res.status(500).json("Message not sent successfully");
  }
};

module.exports = feedBackForm;
