import mongoose from "mongoose";

//this is subschema we use in interviewReportSchema
const technicalQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Technical question is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }
}, {
    _id: false
})

//this is subschema we use in interviewReportSchema
const behavioralQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "Behavioral question is required"]
    },
    intention: {
        type: String,
        required: [true, "Intention is required"]
    },
    answer: {
        type: String,
        required: [true, "Answer is required"]
    }

}, {
    _id: false
})

//this is subschema we use in interviewReportSchema
const skillgapsSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, "skills are required"]
    },
    severity: {
        type: String,
        enum: ["low", "medium", "high"],
        required: [true, "severity score is required"]
    },
}, {
    _id: false
})

//this is subschema we use in interviewReportSchema
const preparationplanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [true, "day is required field"]
    },
    focus: {
        type: String,
        required: [true, "focus is required field"]
    },
    tasks: [{
        type: String,
        required: [true, "task is required field"]
    }]
}, {
    _id: false
})

const interviewReportSchema = new mongoose.Schema({
    title: {
        type: String,
    },
    resume: {
        type: String,
    },
    jobDescription: {
        type: String,
    },
    selfDescription: {
        type: String,
    },
    matchScore: {
        type: Number,
        min: 0,
        max: 100,
    },
    //here we are using the subschema made above
    technicalQuestions: [technicalQuestionsSchema],
    behavioralQuestions: [behavioralQuestionsSchema],
    skillGaps: [skillgapsSchema],
    preparationPlan: [preparationplanSchema],
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users"
    },
    title: {
        type: String,
        required: [true, "Job Title is required"]
    }
}, {
    timestamps: true,
})

const interviewReportModel = mongoose.model("interviewReport", interviewReportSchema)

export default interviewReportModel;