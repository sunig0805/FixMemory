import { useState } from "react";

import {
    GitBranch,
    Clock3,
    CircleCheck,
    CircleX,
    Plus,
    Route,
    Trophy,
    AlertCircle
} from "lucide-react";

import { addAttempt } from "../services/api";

function DebuggingJourney({ errors = [], refreshData }) {
    const [selectedId, setSelectedId] = useState("");
    const [description, setDescription] = useState("");
    const [result, setResult] = useState("Failed");
    const [timeSpent, setTimeSpent] = useState("");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const selected = errors.find(
        record => record._id === selectedId
    ) || errors[0];

    const attempts = selected?.attempts || [];

    const successful = attempts.filter(
        attempt => attempt.result === "Successful"
    ).length;

    const failed = attempts.filter(
        attempt => attempt.result === "Failed"
    ).length;

    const totalTime = attempts.reduce(
        (total, attempt) => total + attempt.timeSpent,
        0
    );

    async function handleSubmit(event) {
        event.preventDefault();
        if (!selected?._id) {
    setError("Please select an error record first.");
    return;
}

        if (!selected) return;

        setError("");
        setMessage("");

        try {
            setSaving(true);

            await addAttempt(selected._id, {
                description,
                result,
                timeSpent: Number(timeSpent)
            });

            setDescription("");
            setTimeSpent("");
            setResult("Failed");

            await refreshData();

            setMessage("Debugging attempt recorded.");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save debugging attempt."
            );
        } finally {
            setSaving(false);
        }
    }

    return (
        <div className="journey-page">

            <div className="page-heading">
                <div>
                    <p className="eyebrow">LEARNING THROUGH EXPERIENCE</p>
                    <h1>Debugging Journey</h1>

                    <p>
                        Every failed attempt brings you closer
                        to a working solution.
                    </p>
                </div>
            </div>

            <section className="journey-banner">
                <div className="journey-banner-icon">
                    <Route size={42} />
                </div>

                <div>
                    <h2>Progress, not just solutions.</h2>

                    <p>
                        Preserve what worked, what failed
                        and what you learned along the way.
                    </p>
                </div>
            </section>

            {errors.length === 0 ? (
                <section className="panel empty-state large-empty">
                    <GitBranch size={48} />
                    <h3>No debugging journeys yet</h3>
                    <p>Add an error in your Error Vault first.</p>
                </section>
            ) : (
                <>
                    <section className="panel">
                        <div className="form-group">
                            <label htmlFor="journeyRecord">
                                Select an error record
                            </label>

                            <select
                                id="journeyRecord"
                                value={selected?._id || ""}
                                onChange={event => {
                                    setSelectedId(event.target.value);
                                    setMessage("");
                                    setError("");
                                }}
                            >
                                {errors.map(record => (
                                    <option
                                        key={record._id}
                                        value={record._id}
                                    >
                                        {record.title}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <pre className="error-code">
                            {selected?.errorMessage}
                        </pre>
                    </section>

                    <div className="journey-stats">

                        <div className="journey-stat purple">
                            <GitBranch size={24} />
                            <h2>{attempts.length}</h2>
                            <p>Total Attempts</p>
                        </div>

                        <div className="journey-stat red">
                            <CircleX size={24} />
                            <h2>{failed}</h2>
                            <p>Failed Attempts</p>
                        </div>

                        <div className="journey-stat green">
                            <CircleCheck size={24} />
                            <h2>{successful}</h2>
                            <p>Successful Attempts</p>
                        </div>

                        <div className="journey-stat blue">
                            <Clock3 size={24} />
                            <h2>{totalTime}m</h2>
                            <p>Attempt Duration</p>
                        </div>

                    </div>

                    <div className="journey-grid">

                        <section className="panel">
                            <div className="panel-heading">
                                <div>
                                    <h3>Debugging Timeline</h3>
                                    <p>Your path towards a solution</p>
                                </div>

                                <GitBranch size={22} />
                            </div>

                            <div className="timeline">

                                <div className="timeline-item">
                                    <div className="timeline-dot start">
                                        <AlertCircle size={18} />
                                    </div>

                                    <div className="timeline-content">
                                        <span className="timeline-label">
                                            START
                                        </span>

                                        <h4>Error Encountered</h4>
                                        <p>{selected?.title}</p>
                                    </div>
                                </div>

                                {attempts.map((attempt, index) => (
                                    <div
                                        className="timeline-item"
                                        key={attempt._id || index}
                                    >
                                        <div
                                            className={`timeline-dot ${
                                                attempt.result === "Successful"
                                                    ? "success"
                                                    : "failure"
                                            }`}
                                        >
                                            {attempt.result === "Successful"
                                                ? <CircleCheck size={18} />
                                                : <CircleX size={18} />}
                                        </div>

                                        <div className="timeline-content">

                                            <div className="timeline-header">
                                                <span className="timeline-label">
                                                    ATTEMPT {index + 1}
                                                </span>

                                                <span
                                                    className={`status-badge ${
                                                        attempt.result === "Successful"
                                                            ? "resolved"
                                                            : "unresolved"
                                                    }`}
                                                >
                                                    {attempt.result}
                                                </span>
                                            </div>

                                            <p>{attempt.description}</p>

                                            <div className="timeline-time">
                                                <Clock3 size={15} />
                                                {attempt.timeSpent} minutes
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                {selected?.status === "Resolved" && (
                                    <div className="timeline-item">
                                        <div className="timeline-dot success">
                                            <Trophy size={18} />
                                        </div>

                                        <div className="timeline-content">
                                            <span className="timeline-label">
                                                RESOLUTION
                                            </span>

                                            <h4>Problem Solved</h4>
                                            <p>{selected.solution}</p>
                                        </div>
                                    </div>
                                )}

                            </div>
                        </section>

                        <section className="panel attempt-panel">
                            <div className="panel-heading">
                                <div>
                                    <h3>Record an Attempt</h3>
                                    <p>Save your debugging experience</p>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit}>

                                <div className="form-group">
                                    <label htmlFor="description">
                                        What did you try?
                                    </label>

                                    <textarea
                                        id="description"
                                        value={description}
                                        onChange={event =>
                                            setDescription(event.target.value)
                                        }
                                        placeholder="Describe the debugging approach..."
                                        rows={5}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Attempt Result</label>

                                    <div className="result-options">
                                        <button
                                            type="button"
                                            aria-pressed={result === "Failed"}
                                            className={`result-option failed ${
                                                result === "Failed"
                                                    ? "selected"
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                setResult("Failed")
                                            }
                                        >
                                            <CircleX size={21} />
                                            Failed
                                        </button>

                                        <button
                                            type="button"
                                            aria-pressed={result === "Successful"}
                                            className={`result-option successful ${
                                                result === "Successful"
                                                    ? "selected"
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                setResult("Successful")
                                            }
                                        >
                                            <CircleCheck size={21} />
                                            Successful
                                        </button>
                                    </div>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="attemptTime">
                                        Time Spent (minutes)
                                    </label>

                                    <input
                                        id="attemptTime"
                                        type="number"
                                        min="0"
                                        step="any"
                                        value={timeSpent}
                                        onChange={event =>
                                            setTimeSpent(event.target.value)
                                        }
                                        required
                                    />
                                </div>

                                {error && (
                                    <div className="error-alert" role="alert">
                                        {error}
                                    </div>
                                )}

                                {message && (
                                    <div className="success-alert" role="status">
                                        {message}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="primary-button full-width"
                                    disabled={saving}
                                >
                                    <Plus size={19} />

                                    {saving
                                        ? "Recording..."
                                        : "Record Attempt"}
                                </button>
                            </form>

                            <div className="journey-tip">
                                <h4>Remember</h4>

                                <p>
                                    Failed attempts are valuable.
                                    Recording them helps you avoid
                                    repeating the same mistakes.
                                </p>
                            </div>
                        </section>

                    </div>
                </>
            )}

        </div>
    );
}

export default DebuggingJourney;