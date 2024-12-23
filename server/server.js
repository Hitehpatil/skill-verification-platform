// test working properly
require("dotenv").config();
const nodemailer  = require("nodemailer");
const express = require("express");
const cors = require("cors");
const app = express();
const authRouter = require("./router/auth-router");
const feedbackRouter = require("./router/feedback-routes");
const testRoutes = require("./router/test-router");
const resultRouter = require("./router/result-router");
// const quizRouter = require('./router/quiz-router');

//admin route
const adminRouter = require("./router/admin-router");
const connectDb = require("./utils/db");



const errorMiddleware = require("./middlewares/error-middleware");

const corsOptions = {
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD"],
    credentials: true,
};
     
app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/form", feedbackRouter);
app.use("/api/data", testRoutes); 
// app.use('/api/quiz', quizRouter);
//admin route
app.use("/api/admin" , adminRouter);
app.use("/api/results", resultRouter);




app.use(errorMiddleware);


//node mailer

 const auth = nodemailer.createTransport({
        service: "gmail",
        secure : true,
        port : 465,
        auth: {
            user: "shinchanfriend123@gmail.com",
            pass: "aljo uriu mhpv iuvi"

        }
    });

    const receiver = {
        from : "shinchanfriend123@gmail.com",
        to : "nmimsshirpur84@gmail.com",
        subject : "congrulation you have make it!!!",
        text : "Hello we have send this mail to you that you have successfully completed the test also you have score well.this mail is send by mt hitesh patil"
    };

    auth.sendMail(receiver, (error, emailResponse) => {
        if(error)
        throw error;
        console.log("success!");
        response.end();
    });


    //mail end here
const PORT = process.env.PORT ||3080;

connectDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Server is running at port: ${PORT}`);
    });
});



