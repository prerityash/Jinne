import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",  //remember this to change
    withCredentials : true,
})

export const generateInterviewReport = async ({ jobDescription, selfDescription, resumeFile }) => {

    //frontend uses forms to post to the data to backend
    const formData = new FormData()
    formData.append("jobDescription", jobDescription)
    formData.append("selfDescription", selfDescription)
    formData.append("resume", resumeFile)

    const response = await api.post("/api/interview/", formData, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
    })

    return response.data
}

export const getInterviewReportById = async (interviewId) => {
    const response = await api.get(`/api/interview/report/${interviewId}`)

    return response.data
}

export const getAllInterviewReports = async () => {
    const response = await api.get("/api/interview/")

    return response.data
}