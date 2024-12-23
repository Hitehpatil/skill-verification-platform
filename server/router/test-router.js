// const express = require("express");
// const getTests = require("../controllers/test-controller");
// const router = express.Router();

// router.get("/test", getTests); // Correct route with leading "/"

// module.exports = router;


const express = require("express");
const getTests = require("../controllers/test-controller");
const router = express.Router();

router.get("/test", getTests);

module.exports = router;
