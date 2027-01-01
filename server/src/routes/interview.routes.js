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

/* authMiddleware.authUser does that it only forwards report if user is logged in*/
interviewRouter.post("/", authMiddleware.authUser, handleResumeUpload, interviewController.generateInterviewReportController);

export default interviewRouter;