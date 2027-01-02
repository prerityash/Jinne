import { useState } from "react";
import { Link } from "react-router";
import "../style/interview.scss";

const DEFAULT_REPORT = {
    title: "Frontend Engineering Intern",
    matchScore: 88,
    technicalQuestions: [
        {
            question: "How do you ensure responsive design across various mobile and desktop devices in React?",
            intention: "To test the candidate's understanding of CSS media queries, Tailwind CSS, and modern responsive web design principles.",
            answer: "Explain the use of relative units, CSS Flexbox/Grid, and utility classes in Tailwind CSS. Mention testing layout shifts across viewports using browser developer tools and handling breakpoints effectively."
        },
        {
            question: "How do you handle asynchronous API calls, loading states, and error handling in React?",
            intention: "To evaluate practical API integration skills, state management, and user experience considerations during network failures.",
            answer: "Discuss using async/await inside useEffect or custom hooks, maintaining separate state variables for loading, data, and error, and rendering conditional UI feedback (spinners, error messages) accordingly."
        },
        {
            question: "What is component reusability, and how do you design reusable components in React?",
            intention: "To gauge the candidate's ability to structure clean, modular, and maintainable frontend code as outlined in the job description.",
            answer: "Explain the concept of separating presentational and container components, utilizing props effectively for customization, avoiding tight coupling, and keeping components small and focused on a single responsibility."
        }
    ],
    behavioralQuestions: [
        {
            question: "Can you describe a project where you collaborated with others or managed code contributions using Git?",
            intention: "To assess teamwork, version control workflows, and code review participation.",
            answer: "Use the STAR method. Describe your role in projects like 'Jinne' or 'Infinite Learn', mention branching strategies, resolving merge conflicts, and collaborating via GitHub pull requests."
        },
        {
            question: "How do you approach debugging a UI bug that only appears on specific browsers or mobile devices?",
            intention: "To evaluate problem-solving capabilities, persistence, and cross-browser testing methodologies.",
            answer: "Explain the process of isolating the issue using device emulators, checking CSS prefixes or compatibility tables (like Can I use), and debugging via remote debugging tools on mobile browsers."
        }
    ],
    skillGaps: [
        {
            skill: "Advanced Frontend Performance Optimization (memoization, lazy loading)",
            severity: "low"
        },
        {
            skill: "Mobile-specific testing and cross-browser debugging tools",
            severity: "low"
        }
    ],
    preparationPlan: [
        {
            day: 1,
            focus: "Core JavaScript and ES6+ Refresher",
            tasks: [
                "Review asynchronous JavaScript (Promises, async/await, fetch API).",
                "Practice array methods like map, filter, and reduce.",
                "Brush up on closures, scoping, and ES6 destructuring."
            ]
        },
        {
            day: 2,
            focus: "React.js Concepts and Component Architecture",
            tasks: [
                "Revise React Hooks (useState, useEffect, useMemo, useCallback).",
                "Practice building reusable components with clean prop drilling and state management.",
                "Review form validation handling techniques."
            ]
        },
        {
            day: 3,
            focus: "API Integration, Loading, and Error States",
            tasks: [
                "Build a small mock application focusing purely on robust API fetching.",
                "Implement explicit loading spinners and fallback error boundaries.",
                "Practice handling network timeouts and edge cases."
            ]
        },
        {
            day: 4,
            focus: "Responsive Design & CSS/Tailwind",
            tasks: [
                "Practice Flexbox and Grid layouts for fluid responsiveness.",
                "Review Tailwind CSS utility classes for mobile-first design.",
                "Test responsiveness across simulated device viewports."
            ]
        },
        {
            day: 5,
            focus: "Mock Interview & Git Workflow Review",
            tasks: [
                "Go over common frontend interview questions and practice explaining technical decisions.",
                "Review Git commands for branching, merging, and resolving conflicts.",
                "Polish GitHub README profiles for projects like Jinne and Infinite Learn."
            ]
        }
    ]
};

function getFitLabel(score) {
    if (score >= 80) return "Strong fit";
    if (score >= 60) return "Good fit";
    return "Needs work";
}

const Interview = ({ report = DEFAULT_REPORT }) => {
    const technicalQuestions = report.technicalQuestions ?? [];
    const behavioralQuestions = report.behavioralQuestions ?? [];
    const skillGaps = report.skillGaps ?? [];
    const preparationPlan = report.preparationPlan ?? [];

    const totalQuestions = technicalQuestions.length + behavioralQuestions.length;
    const totalTasks = preparationPlan.reduce((sum, day) => sum + (day.tasks?.length ?? 0), 0);

    const [activeCategory, setActiveCategory] = useState("technical");
    const [activeDay, setActiveDay] = useState(preparationPlan[0]?.day ?? 1);
    const [openAnswers, setOpenAnswers] = useState({ "tech-0": true, "behav-0": true });
    const [checkedTasks, setCheckedTasks] = useState({});

    const toggleAnswer = (key) => {
        setOpenAnswers((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const toggleTask = (key) => {
        setCheckedTasks((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const completedTasks = Object.values(checkedTasks).filter(Boolean).length;
    const currentQuestions = activeCategory === "technical" ? technicalQuestions : behavioralQuestions;
    const questionPrefix = activeCategory === "technical" ? "Q" : "B";
    const keyPrefix = activeCategory === "technical" ? "tech" : "behav";
    const activeDayPlan = preparationPlan.find((item) => item.day === activeDay) ?? preparationPlan[0];
    const matchScore = Math.max(0, Math.min(100, report.matchScore ?? 0));

    return (
        <div className="report-page">
            {/* Minimal Top Workspace Bar */}
            <header className="report-header">
                <div className="report-header__inner">
                    <div className="report-brand">
                        <div className="report-brand__logo" aria-hidden="true">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10.5 2.5V9.5C10.5 11.433 8.933 13 7 13C5.34315 13 4 11.6569 4 10" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
                                <circle cx="10.5" cy="2.5" r="1.25" fill="white" />
                            </svg>
                        </div>
                        <span className="report-brand__name">Jinne</span>
                        <span className="report-brand__slash" aria-hidden="true">/</span>
                        <span className="report-brand__crumb">Preparation report</span>
                    </div>

                    <div className="report-header__actions">
                        <span className="report-date">
                            {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </span>
                        <Link to="/dashboard" className="report-back-btn">
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                            </svg>
                            <span>New preparation</span>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Report Container */}
            <main className="report-main">
                {/* Report Title & Overview Strip */}
                <section className="report-overview">
                    <div className="report-overview__copy">
                        <div className="report-overview__meta">
                            <span className="report-ready-pill">
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                    <polyline points="22 4 12 14.01 9 11.01" />
                                </svg>
                                Report ready
                            </span>
                            <span className="report-mono">{preparationPlan.length}-day roadmap</span>
                        </div>
                        <h1 className="report-overview__title">{report.title || "Interview Preparation Report"}</h1>
                        <p className="report-overview__subtitle">
                            Tailored interview questions, skill-gap analysis, and a {preparationPlan.length}-day study plan
                            generated from your resume and target role.
                        </p>
                    </div>

                    <div className="report-metrics">
                        <div className="report-metric">
                            <span className="report-metric__value">{totalQuestions}</span>
                            <span className="report-metric__label">Questions</span>
                        </div>
                        <div className="report-metric report-metric--bordered">
                            <span className="report-metric__value">{skillGaps.length}</span>
                            <span className="report-metric__label">Skill gaps</span>
                        </div>
                        <div className="report-metric report-metric--bordered">
                            <span className="report-metric__value">{preparationPlan.length}d</span>
                            <span className="report-metric__label">Prep plan</span>
                        </div>
                    </div>
                </section>

                {/* Two-Column Workspace Grid */}
                <div className="report-grid">
                    {/* Left / Main Column */}
                    <div className="report-col-main">
                        {/* Interview Questions Card */}
                        <section className="report-card">
                            <header className="report-card__header">
                                <div className="report-card__heading">
                                    <h2 className="report-card__title">Interview questions</h2>
                                    <p className="report-card__desc">
                                        Practice answering before revealing the suggested approach.
                                    </p>
                                </div>

                                <div role="tablist" aria-label="Question category" className="report-tabs">
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected={activeCategory === "technical"}
                                        className={`report-tab ${activeCategory === "technical" ? "is-active" : ""}`}
                                        onClick={() => setActiveCategory("technical")}
                                    >
                                        Technical ({technicalQuestions.length})
                                    </button>
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected={activeCategory === "behavioral"}
                                        className={`report-tab ${activeCategory === "behavioral" ? "is-active" : ""}`}
                                        onClick={() => setActiveCategory("behavioral")}
                                    >
                                        Behavioral ({behavioralQuestions.length})
                                    </button>
                                </div>
                            </header>

                            <div role="tabpanel" className="report-questions">
                                {currentQuestions.map((item, idx) => {
                                    const answerKey = `${keyPrefix}-${idx}`;
                                    const isOpen = Boolean(openAnswers[answerKey]);

                                    return (
                                        <article key={answerKey} className="report-question">
                                            <div className="report-question__head">
                                                <span className="report-badge">{questionPrefix}{idx + 1}</span>
                                                <h3 className="report-question__title">{item.question}</h3>
                                            </div>

                                            <div className="report-intention">
                                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <circle cx="12" cy="12" r="6" />
                                                    <circle cx="12" cy="12" r="2" />
                                                </svg>
                                                <p>
                                                    <strong>Intention:</strong> {item.intention}
                                                </p>
                                            </div>

                                            <div className="report-answer-wrap">
                                                <button
                                                    type="button"
                                                    aria-expanded={isOpen}
                                                    className="report-toggle-btn"
                                                    onClick={() => toggleAnswer(answerKey)}
                                                >
                                                    {isOpen ? (
                                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                                                            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                                                            <line x1="1" y1="1" x2="23" y2="23" />
                                                        </svg>
                                                    ) : (
                                                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                            <circle cx="12" cy="12" r="3" />
                                                        </svg>
                                                    )}
                                                    <span>{isOpen ? "Hide suggested answer" : "Show suggested answer"}</span>
                                                </button>

                                                {isOpen && (
                                                    <div className="report-answer-box">
                                                        <p>{item.answer}</p>
                                                    </div>
                                                )}
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        </section>

                        {/* Preparation Plan Card */}
                        {preparationPlan.length > 0 && (
                            <section className="report-card">
                                <header className="report-card__header">
                                    <div className="report-card__heading">
                                        <h2 className="report-card__title">{preparationPlan.length}-day preparation plan</h2>
                                        <p className="report-card__desc">
                                            Check off daily tasks as you work through your study roadmap.
                                        </p>
                                    </div>
                                    <span className="report-progress-pill">
                                        {completedTasks} / {totalTasks} tasks
                                    </span>
                                </header>

                                <div className="report-day-tabs" role="tablist" aria-label="Preparation days">
                                    {preparationPlan.map((item) => (
                                        <button
                                            key={item.day}
                                            type="button"
                                            role="tab"
                                            aria-selected={activeDay === item.day}
                                            className={`report-day-tab ${activeDay === item.day ? "is-active" : ""}`}
                                            onClick={() => setActiveDay(item.day)}
                                        >
                                            Day {item.day}
                                        </button>
                                    ))}
                                </div>

                                {activeDayPlan && (
                                    <div className="report-day-panel">
                                        <div className="report-day-panel__head">
                                            <span className="report-day-kicker">DAY {activeDayPlan.day} FOCUS</span>
                                            <h3 className="report-day-panel__title">{activeDayPlan.focus}</h3>
                                        </div>

                                        <ul className="report-task-list">
                                            {(activeDayPlan.tasks ?? []).map((task, idx) => {
                                                const taskKey = `d${activeDayPlan.day}-t${idx}`;
                                                const isChecked = Boolean(checkedTasks[taskKey]);
                                                return (
                                                    <li key={taskKey} className="report-task-item">
                                                        <input
                                                            type="checkbox"
                                                            id={taskKey}
                                                            checked={isChecked}
                                                            onChange={() => toggleTask(taskKey)}
                                                            className="report-checkbox"
                                                        />
                                                        <label
                                                            htmlFor={taskKey}
                                                            className={`report-task-label ${isChecked ? "is-checked" : ""}`}
                                                        >
                                                            {task}
                                                        </label>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                )}
                            </section>
                        )}
                    </div>

                    {/* Right Sidebar Column */}
                    <aside className="report-col-side">
                        {/* Match Score Card */}
                        <section className="report-card report-side-card">
                            <header className="report-side-card__header">
                                <h2 className="report-side-card__title">Role match score</h2>
                                <span className="report-ready-pill">{getFitLabel(matchScore)}</span>
                            </header>

                            <div className="report-score">
                                <span className="report-score__value">{matchScore}%</span>
                                <span className="report-score__label">alignment</span>
                            </div>

                            <div
                                className="report-progressbar"
                                role="progressbar"
                                aria-valuenow={matchScore}
                                aria-valuemin={0}
                                aria-valuemax={100}
                                aria-label={`Role match score ${matchScore} percent`}
                            >
                                <div className="report-progressbar__fill" style={{ width: `${matchScore}%` }} />
                            </div>

                            <p className="report-card__desc">
                                Your background alignment against the requirements for {report.title || "this role"}.
                            </p>
                        </section>

                        {/* Skill Gaps Card */}
                        <section className="report-card report-side-card">
                            <header className="report-side-card__header">
                                <h2 className="report-side-card__title">Skill gaps</h2>
                                <span className="report-mono">{skillGaps.length} identified</span>
                            </header>

                            <ul className="report-gap-list">
                                {skillGaps.map((gap, idx) => (
                                    <li key={`${gap.skill}-${idx}`} className="report-gap-item">
                                        <div className="report-gap-item__head">
                                            <span className="report-gap-item__kicker">Gap {idx + 1}</span>
                                            <span className={`report-severity report-severity--${gap.severity || "low"}`}>
                                                {gap.severity || "low"}
                                            </span>
                                        </div>
                                        <p className="report-gap-item__skill">{gap.skill}</p>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default Interview;