import express from 'express';
import authMiddleware from '../middlewares/auth.middleware.js';
import upload from '../middlewares/file.middleware.js';
import interviewController from '../controllers/interview.controller.js';

const interviewRouter = express.Router();

function handleResumeUpload(req, res, next) {
    upload.single("resume")(req, res, (err) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        next();
    });
}

/* authMiddleware.authUser does that it only forwards report if user is logged in! so 1st it authorize the user then do rest work */
interviewRouter.post("/", authMiddleware.authUser, handleResumeUpload, interviewController.generateInterViewReportController);

// this is to get specific report by id 
interviewRouter.get("/report/:interviewId", authMiddleware.authUser, handleResumeUpload, interviewController.getInterViewReportByIdController);

//this route is to get all report
interviewRouter.get("/", authMiddleware.authUser, interviewController.getAllInterviewReportsController)

export default interviewRouter;