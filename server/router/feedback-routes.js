const express = require("express");
const router = express.Router();

const FeedBack = require("../controllers/FeedBack-Controller");
const feedBackForm = require("../controllers/FeedBack-Controller");

router.route("/feedback").post(feedBackForm);

module.exports = router;