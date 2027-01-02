import { useRef, useState } from "react";
import "../style/home.scss";

const SAMPLE_ROLE =
    "Senior Product Engineer — Developer Experience\n\n" +
    "We are looking for a product-minded engineer to build fast, keyboard-first web interfaces and AI-assisted workflows. " +
    "You will partner closely with design to craft low-latency SaaS experiences using TypeScript, React, and modern CSS.\n\n" +
    "Requirements:\n" +
    "- 3+ years building production web applications\n" +
    "- Strong grasp of accessibility, state management, and performance optimization\n" +
    "- Experience integrating LLM APIs or structured data pipelines";

function formatFileSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const Home = () => {
    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [jdError, setJdError] = useState(false);
    const [resumeError, setResumeError] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const fileInputRef = useRef(null);
    const confirmationRef = useRef(null);

    const handleJobDescriptionChange = (e) => {
        const value = e.target.value;
        setJobDescription(value);
        if (value.trim().length > 0) {
            setJdError(false);
        }
    };

    const handleInsertSample = () => {
        setJobDescription(SAMPLE_ROLE);
        setJdError(false);
    };

    const handleFile = (file) => {
        if (!file) return;
        setSelectedFile(file);
        setResumeError(false);
    };

    const handleFileInputChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    };

    const handleDropzoneClick = () => {
        fileInputRef.current?.click();
    };

    const handleDropzoneKeyDown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer?.files && e.dataTransfer.files.length > 0) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleRemoveFile = () => {
        setSelectedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        let valid = true;

        if (jobDescription.trim().length === 0) {
            setJdError(true);
            valid = false;
        }

        if (!selectedFile) {
            setResumeError(true);
            valid = false;
        }

        if (!valid) return;

        setSubmitted(true);
        requestAnimationFrame(() => {
            confirmationRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    };

    const handleReset = () => {
        setJobDescription("");
        setSelfDescription("");
        setSelectedFile(null);
        setJdError(false);
        setResumeError(false);
        setSubmitted(false);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    return (
        <div className="intake-page">
            {/* Minimal Top Workspace Bar */}
            <header className="intake-header">
                <div className="intake-header__inner">
                    <div className="intake-brand">
                        <div className="intake-brand__logo" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.5 2.5V9.5C10.5 11.433 8.933 13 7 13C5.34315 13 4 11.6569 4 10" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                                <circle cx="10.5" cy="2.5" r="1.25" fill="white" />
                            </svg>
                        </div>
                        <span className="intake-brand__name">Jinne</span>
                        <span className="intake-brand__slash" aria-hidden="true">/</span>
                        <span className="intake-brand__crumb">New preparation</span>
                    </div>

                    <div className="intake-status">
                        <span className="intake-status__dot" aria-hidden="true" />
                        <span className="intake-status__text">Workspace ready</span>
                    </div>
                </div>
            </header>

            {/* Main Centered Intake Workspace */}
            <main className="intake-main">
                {/* Page Header */}
                <section className="intake-hero">
                    <h1 className="intake-hero__title">Prepare your next application</h1>
                    <p className="intake-hero__subtitle">
                        Enter the target job description, share a short overview of your background, and upload your
                        current resume. Jinne will identify skill gaps, tailor your resume for ATS, and generate
                        targeted interview prep.
                    </p>
                </section>

                {/* Unified Intake Form Card */}
                <form className="intake-card" onSubmit={handleSubmit} noValidate>
                    {/* Field 1: Job Description */}
                    <div className="intake-section">
                        <div className="intake-field-head">
                            <label htmlFor="jobDescription" className="intake-label">
                                Job description
                            </label>
                            <div className="intake-field-meta">
                                <button
                                    type="button"
                                    className="intake-link-btn"
                                    onClick={handleInsertSample}
                                >
                                    Insert sample role
                                </button>
                                <span className="intake-counter">
                                    {jobDescription.length.toLocaleString()} chars
                                </span>
                            </div>
                        </div>

                        <textarea
                            id="jobDescription"
                            name="jobDescription"
                            rows={6}
                            required
                            value={jobDescription}
                            onChange={handleJobDescriptionChange}
                            placeholder="Paste the full job description, key responsibilities, and required qualifications..."
                            aria-describedby="jobDescriptionHint"
                            aria-invalid={jdError ? "true" : undefined}
                            className="intake-textarea"
                        />

                        <p id="jobDescriptionHint" className="intake-hint">
                            Include required skills, tools, and seniority level for accurate skill-gap benchmarking.
                        </p>
                        {jdError && (
                            <p role="alert" className="intake-error">
                                Please paste a job description to analyze.
                            </p>
                        )}
                    </div>

                    <div className="intake-divider" />

                    {/* Field 2: Self Description */}
                    <div className="intake-section">
                        <div className="intake-field-head">
                            <label htmlFor="selfDescription" className="intake-label">
                                Self description
                            </label>
                            <span className="intake-counter">
                                {selfDescription.length.toLocaleString()} chars
                            </span>
                        </div>

                        <textarea
                            id="selfDescription"
                            name="selfDescription"
                            rows={4}
                            value={selfDescription}
                            onChange={(e) => setSelfDescription(e.target.value)}
                            placeholder="Summarize your background, years of experience, career goals, or specific achievements you want to emphasize..."
                            aria-describedby="selfDescriptionHint"
                            className="intake-textarea"
                        />

                        <p id="selfDescriptionHint" className="intake-hint">
                            Helps Jinne align your personal narrative with the role&apos;s priorities and tailor interview questions.
                        </p>
                    </div>

                    <div className="intake-divider" />

                    {/* Field 3: Resume Upload */}
                    <div className="intake-section">
                        <div className="intake-field-head">
                            <span className="intake-label">Resume</span>
                            <span className="intake-counter">PDF · Max 3 MB</span>
                        </div>

                        <input
                            ref={fileInputRef}
                            id="resume"
                            name="resume"
                            type="file"
                            accept=".pdf,application/pdf"
                            onChange={handleFileInputChange}
                            className="sr-only"
                        />

                        {!selectedFile ? (
                            <div
                                role="button"
                                tabIndex={0}
                                aria-label="Upload resume file"
                                className={`intake-dropzone ${isDragging ? "is-dragging" : ""}`}
                                onClick={handleDropzoneClick}
                                onKeyDown={handleDropzoneKeyDown}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                            >
                                <div className="intake-dropzone__icon" aria-hidden="true">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                        <polyline points="14 2 14 8 20 8" />
                                        <line x1="12" y1="18" x2="12" y2="12" />
                                        <polyline points="9 15 12 12 15 15" />
                                    </svg>
                                </div>
                                <div className="intake-dropzone__copy">
                                    <p className="intake-dropzone__title">
                                        <span>Click to upload</span> or drag and drop your resume
                                    </p>
                                    <p className="intake-hint">
                                        ATS parsing works best with text-based PDF files
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="intake-file-preview">
                                <div className="intake-file-preview__info">
                                    <div className="intake-file-preview__icon" aria-hidden="true">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                            <polyline points="14 2 14 8 20 8" />
                                            <line x1="8" y1="13" x2="16" y2="13" />
                                            <line x1="8" y1="17" x2="14" y2="17" />
                                        </svg>
                                    </div>
                                    <div className="intake-file-preview__meta">
                                        <span className="intake-file-preview__name">{selectedFile.name}</span>
                                        <span className="intake-counter">{formatFileSize(selectedFile.size)}</span>
                                    </div>
                                </div>

                                <div className="intake-file-preview__actions">
                                    <span className="intake-ready-pill">
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                            <polyline points="22 4 12 14.01 9 11.01" />
                                        </svg>
                                        Ready
                                    </span>
                                    <button
                                        type="button"
                                        aria-label="Remove uploaded resume"
                                        className="intake-icon-btn"
                                        onClick={handleRemoveFile}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <line x1="18" y1="6" x2="6" y2="18" />
                                            <line x1="6" y1="6" x2="18" y2="18" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        )}

                        {resumeError && (
                            <p role="alert" className="intake-error">
                                Please upload your resume before submitting.
                            </p>
                        )}
                    </div>

                    {/* Card Footer: Submit Action */}
                    <footer className="intake-footer">
                        <div className="intake-privacy">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                            </svg>
                            <span>Private to your workspace. Never shared externally.</span>
                        </div>

                        <button type="submit" className="intake-submit-btn">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 3l1.912 5.813L20 12l-6.088 3.187L12 21l-1.912-5.813L4 12l6.088-3.187L12 3z" />
                            </svg>
                            <span>Analyze &amp; Prepare</span>
                        </button>
                    </footer>
                </form>

                {/* Submission Confirmation Banner */}
                {submitted && (
                    <section ref={confirmationRef} role="status" className="intake-confirmation">
                        <div className="intake-confirmation__content">
                            <svg className="intake-confirmation__icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                <polyline points="22 4 12 14.01 9 11.01" />
                            </svg>
                            <div className="intake-confirmation__text">
                                <span className="intake-confirmation__title">Preparation started</span>
                                <span className="intake-confirmation__desc">
                                    Jinne is analyzing your resume against the job description to build your skill-gap report and interview kit.
                                </span>
                            </div>
                        </div>
                        <button type="button" className="intake-secondary-btn" onClick={handleReset}>
                            New entry
                        </button>
                    </section>
                )}
            </main>
        </div>
    );
};

export default Home;