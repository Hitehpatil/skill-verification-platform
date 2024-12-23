// const {schema , model} = require("mongoose");
// const { required } = require("../validators/auth-validators");
// const FeedbackSchema = new  Schema({
// username: {type:String , required: true},
// email: {type:String , required: true},
// message: {type:String , required: true}
// });
// const feedBack = new model("FeedBack" , FeedbackSchema);
// module.exports = feedBack;


const { Schema, model } = require("mongoose");

const FeedbackSchema = new Schema({
  username: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true }
});

const FeedBack = model("FeedBack", FeedbackSchema);
module.exports = FeedBack;
