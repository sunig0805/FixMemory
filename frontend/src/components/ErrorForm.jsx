import { useState } from "react";
import { X, Save, FileCode2 } from "lucide-react";

const categories = [
    "Database",
    "Frontend",
    "Backend",
    "Dependencies",
    "Git",
    "Configuration",
    "Other"
];

function ErrorForm({ record, onSave, onClose }) {
    const [form, setForm] = useState({
        title: record?.title || "",
        errorMessage: record?.errorMessage || "",
        technology: record?.technology || "",
        category: record?.category || "Other",
        rootCause: record?.rootCause || "",
        solution: record?.solution || "",
        prevention: record?.prevention || "",
        status: record?.status || "Unresolved",
        timeSpent: record?.timeSpent || 0
    });

    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setForm(previous => ({
            ...previous,
            [name]: value
        }));
    }

 
async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.title.trim()) {
        setError("Error title is required.");
        return;
    }

    if (!form.errorMessage.trim()) {
        setError("Error message is required.");
        return;
    }

    if (!form.technology.trim()) {
        setError("Technology is required.");
        return;
    }

    const time = Number(form.timeSpent);

    if (
        String(form.timeSpent).trim() === "" ||
        !Number.isFinite(time) ||
        time < 0
    ) {
        setError("Enter a valid debugging time.");
        return;
    }

    if (
        form.status === "Resolved" &&
        !form.solution.trim()
    ) {
        setError("Please enter the solution for this error.");
        return;
    }

    try {
        setSaving(true);

        await onSave({
            ...form,
            title: form.title.trim(),
            errorMessage: form.errorMessage.trim(),
            technology: form.technology.trim(),
            timeSpent: time
        });

        onClose();
    } catch (err) {
        setError(
            err.response?.data?.message ||
            "Unable to save the error. Please try again."
        );
    } finally {
        setSaving(false);
    }
}

    return (
        <div className="modal-overlay">
            <div
                className="form-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="error-form-title"
            >
                <div className="modal-heading">
                    <div className="modal-title">
                        <div className="form-icon">
                            <FileCode2 size={25} />
                        </div>

                        <div>
                            <h2 id="error-form-title">
                                {record ? "Edit Error" : "Capture New Error"}
                            </h2>

                            <p>Turn a debugging experience into knowledge.</p>
                        </div>
                    </div>

                    <button
                        className="icon-button"
                        onClick={onClose}
                        aria-label="Close form"
                        disabled={saving}
                    >
                        <X size={22} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-section-label">
                        01 — ERROR INFORMATION
                    </div>

                    <div className="form-group">
                        <label htmlFor="title">Error Title *</label>

                        <input
                            id="title"
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="Example: MongoDB connection failed"
                            maxLength={150}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="errorMessage">
                            Error Message *
                        </label>

                        <textarea
                            id="errorMessage"
                            className="code-input"
                            name="errorMessage"
                            value={form.errorMessage}
                            onChange={handleChange}
                            placeholder="Paste the actual error message..."
                            rows={3}
                            required
                        />
                    </div>

                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="technology">Technology *</label>

                            <input
                                id="technology"
                                name="technology"
                                value={form.technology}
                                onChange={handleChange}
                                placeholder="React, Node.js, MongoDB..."
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="category">Category</label>

                            <select
                                id="category"
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                            >
                                {categories.map(category => (
                                    <option key={category}>
                                        {category}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="form-section-label">
                        02 — DEBUGGING KNOWLEDGE
                    </div>

                    <div className="form-group">
                        <label htmlFor="rootCause">Root Cause</label>

                        <textarea
                            id="rootCause"
                            name="rootCause"
                            value={form.rootCause}
                            onChange={handleChange}
                            placeholder="What caused this error?"
                            rows={3}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="solution">Solution</label>

                        <textarea
                            id="solution"
                            name="solution"
                            value={form.solution}
                            onChange={handleChange}
                            placeholder="How did you resolve the problem?"
                            rows={4}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="prevention">
                            Prevention Notes
                        </label>

                        <textarea
                            id="prevention"
                            name="prevention"
                            value={form.prevention}
                            onChange={handleChange}
                            placeholder="How can you avoid this error next time?"
                            rows={3}
                        />
                    </div>

                    <div className="form-section-label">
                        03 — RESOLUTION DETAILS
                    </div>

                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="status">Status</label>

                            <select
                                id="status"
                                name="status"
                                value={form.status}
                                onChange={handleChange}
                            >
                                <option>Unresolved</option>
                                <option>Resolved</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="timeSpent">
                                Time Spent (minutes)
                            </label>

                            <input
                                id="timeSpent"
                                type="number"
                                name="timeSpent"
                                min="0"
                                step="any"
                                value={form.timeSpent}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="error-alert" role="alert">
                            {error}
                        </div>
                    )}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={saving}
                        >
                            <Save size={18} />

                            {saving
                                ? "Saving..."
                                : record
                                    ? "Update Error"
                                    : "Save to Vault"
                            }
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ErrorForm;