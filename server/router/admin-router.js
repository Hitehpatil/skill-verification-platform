
//clude code in which user works properly but not normal users

// const express = require("express");
// const router = express.Router();
// const auth = require("../middlewares/auth-middleware");
// const adminMiddleware = require("../middlewares/admin-middleware");
// const adminController = require("../controllers/admin-controller");

// router.route("/users").get(auth, adminMiddleware, adminController.getAllUsers); // Protect /users route
// router.route("/feedback").get(auth, adminMiddleware, adminController.getAllFeedback); // Protect /feedback route

// module.exports = router;


// admin-router.js
//clude code in which admin works properly but not normal users
// const express = require("express");
// const router = express.Router();
// const auth = require("../middlewares/auth-middleware");
// const adminMiddleware = require("../middlewares/admin-middleware");
// const adminController = require("../controllers/admin-controller");

// router.get("/users", auth, adminMiddleware, adminController.getAllUsers);
// router.get("/feedback", auth, adminMiddleware, adminController.getAllFeedback);

// module.exports = router;


//gpt code in which boths works properly 

const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth-middleware");
const adminMiddleware = require("../middlewares/admin-middleware");
const adminController = require("../controllers/admin-controller");

// Protect /users and /feedback routes
router.route("/users").get(auth, adminMiddleware, adminController.getAllUsers);
router.route("/feedback").get(auth, adminMiddleware, adminController.getAllFeedback);

module.exports = router;

