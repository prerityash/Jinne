import { PDFParse } from "pdf-parse";
import generateInterviewReport from "../services/ai.service.js";
import interviewReportModel from "../models/interviewReport.model.js";

async function generateInterViewReportController(req, res) {

    //this parses pdf data and convert it to raw file and store in var 
    const resumeContent = await (new PDFParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()

    //this destructure the values from body that is posted via form
    const { selfDescription, jobDescription } = req.body

    const interViewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })

    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })

}

export default { generateInterViewReportController };