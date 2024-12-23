const errMiddleware = (err , req , res , next)=>{
    const status = err.status || 501;
    const message = err.message || "backend error from server";
    const extraDetails = err.extraDetails || "Backend error";


    return res.status(status).json({message , extraDetails});
}
module.exports = errMiddleware;