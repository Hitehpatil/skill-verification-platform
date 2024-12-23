

const adminMiddleware = (req, res, next) => {
  try {
   console.log(req.user);
   const adminRole = req.user.isAdmin;
   if(!adminRole){
return res.status(403).json({messge: "access denied user is not admin"});
   }
next();  
} catch (error) {
    next(error);
  }
};

module.exports = adminMiddleware;




//working code
// const adminMiddleware = (req, res, next) => {
//   try {
//     if (!req.user || !req.user.isAdmin) {
//       return res.status(403).json({ message: "Access denied. Admin rights required." });
//     }
//     next();
//   } catch (error) {
//     res.status(500).json({ message: "Server error in admin verification" });
//   }
// };

// module.exports = adminMiddleware;