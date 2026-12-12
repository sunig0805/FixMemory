import { useState } from "react";

import {
    Plus,
    Search,
    Database,
    Pencil,
    Trash2,
    Clock3,
    Repeat,
    ChevronDown,
    ChevronUp,
    Code2,
    ShieldCheck,
    CircleCheck,
    AlertCircle,
    GitBranch,
    Copy,
    Check
} from "lucide-react";

import ErrorForm from "../components/ErrorForm";

import {
    addError,
    updateError,
    deleteError
} from "../services/api";

const categories = [
    "All",
    "Database",
    "Frontend",
    "Backend",
    "Dependencies",
    "Git",
    "Configuration",
    "Other"
];

function ErrorVault({ errors = [], refreshData, setActivePage }) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");
    const [sort, setSort] = useState("Newest");
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState(null);
    const [expanded, setExpanded] = useState(null);
    const [copied, setCopied] = useState(null);
    const [message, setMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const filteredErrors = errors
        .filter(record => {
            const text = [
                record.title,
                record.errorMessage,
                record.technology,
                record.solution,
                record.rootCause
            ].join(" ").toLowerCase();

            const matchesSearch = text.includes(
                search.toLowerCase().trim()
            );

            const matchesCategory =
                category === "All" || record.category === category;

            const matchesStatus =
                status === "All" || record.status === status;

            return matchesSearch &&
                matchesCategory &&
                matchesStatus;
        })
        .sort((a, b) => {
            if (sort === "Oldest") {
                return new Date(a.createdAt) - new Date(b.createdAt);
            }

            if (sort === "Most Reused") {
                return b.recurrenceCount - a.recurrenceCount;
            }

            return new Date(b.createdAt) - new Date(a.createdAt);
        });

    function openNewForm() {
        setEditing(null);
        setShowForm(true);
    }

    function openEditForm(record) {
        setEditing(record);
        setShowForm(true);
    }

    async function handleSave(data) {
        setMessage("");
        setErrorMessage("");

        if (editing) {
            await updateError(editing._id, data);
            setMessage("Error updated successfully.");
        } else {
            await addError(data);
            setMessage("New error saved to your vault.");
        }

        await refreshData();
    }

    async function handleDelete(record) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${record.title}"?`
        );

        if (!confirmed) return;

        try {
            setErrorMessage("");
            setMessage("");

            await deleteError(record._id);
            await refreshData();

            setMessage("Error deleted successfully.");
        } catch (err) {
            setErrorMessage(
                err.response?.data?.message ||
                "Unable to delete the error."
            );
        }
    }

    async function copySolution(record) {
        try {
            await navigator.clipboard.writeText(record.solution);

            setCopied(record._id);

            setTimeout(() => setCopied(null), 2000);
        } catch {
            setErrorMessage("Unable to copy the solution.");
        }
    }

    return (
        <div className="vault-page">

            <div className="page-heading">
                <div>
                    <p className="eyebrow">KNOWLEDGE BASE</p>
                    <h1>Error Vault</h1>

                    <p>
                        Your personal library of errors,
                        solutions and lessons learned.
                    </p>
                </div>

                <button
                    className="primary-button"
                    onClick={openNewForm}
                >
                    <Plus size={20} />
                    Capture Error
                </button>
            </div>

            <div className="vault-summary">
                <div className="vault-summary-icon">
                    <Database size={34} />
                </div>

                <div>
                    <h2>{errors.length} Knowledge Records</h2>
                    <p>Every saved error is a future shortcut.</p>
                </div>

                <div className="vault-summary-count">
                    <CircleCheck size={21} />

                    {errors.filter(
                        record => record.status === "Resolved"
                    ).length} Resolved
                </div>
            </div>

            {message && (
                <div className="success-alert" role="status">
                    <CircleCheck size={18} />
                    {message}
                </div>
            )}

            {errorMessage && (
                <div className="error-alert" role="alert">
                    <AlertCircle size={18} />
                    {errorMessage}
                </div>
            )}

            <div className="vault-toolbar">
                <div className="search-input">
                    <Search size={20} />

                    <input
                        aria-label="Search error records"
                        placeholder="Search errors, technologies, solutions..."
                        value={search}
                        onChange={event =>
                            setSearch(event.target.value)
                        }
                    />
                </div>

                <select
                    aria-label="Filter by status"
                    value={status}
                    onChange={event =>
                        setStatus(event.target.value)
                    }
                >
                    <option value="All">All Statuses</option>
                    <option>Resolved</option>
                    <option>Unresolved</option>
                </select>

                <select
                    aria-label="Sort error records"
                    value={sort}
                    onChange={event =>
                        setSort(event.target.value)
                    }
                >
                    <option>Newest</option>
                    <option>Oldest</option>
                    <option>Most Reused</option>
                </select>
            </div>

            <div className="category-tabs">
                {categories.map(item => (
                    <button
                        key={item}
                        className={`category-tab ${
                            category === item ? "selected" : ""
                        }`}
                        aria-pressed={category === item}
                        onClick={() => setCategory(item)}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="results-count">
                Showing {filteredErrors.length} of {errors.length} records
            </div>

            {filteredErrors.length === 0 ? (
                <div className="panel empty-state large-empty">
                    <Database size={48} />

                    <h3>
                        {errors.length === 0
                            ? "Your vault is waiting for its first error"
                            : "No matching errors found"
                        }
                    </h3>

                    <p>
                        {errors.length === 0
                            ? "Start building your personal debugging knowledge base."
                            : "Try changing your search or filters."
                        }
                    </p>

                    {errors.length === 0 && (
                        <button
                            className="primary-button"
                            onClick={openNewForm}
                        >
                            <Plus size={18} />
                            Add First Error
                        </button>
                    )}
                </div>
            ) : (
                <div className="error-card-grid">

                    {filteredErrors.map(record => (
                        <article
                            className="error-card"
                            key={record._id}
                        >
                            <div className="error-card-top">
                                <div className="error-card-icon">
                                    <Code2 size={24} />
                                </div>

                                <span
                                    className={`status-badge ${
                                        record.status === "Resolved"
                                            ? "resolved"
                                            : "unresolved"
                                    }`}
                                >
                                    {record.status}
                                </span>
                            </div>

                            <h3>{record.title}</h3>

                            <div className="tag-row">
                                <span
                                    className={`category-tag ${
                                        record.category.toLowerCase()
                                    }`}
                                >
                                    {record.category}
                                </span>

                                <span className="technology-tag">
                                    {record.technology}
                                </span>
                            </div>

                            <pre className="error-code">
                                {record.errorMessage}
                            </pre>

                            <div className="error-card-metrics">
                                <span>
                                    <Clock3 size={16} />
                                    {record.timeSpent} min
                                </span>

                                <span>
                                    <Repeat size={16} />
                                    {record.recurrenceCount} reuses
                                </span>

                                <span>
                                    <GitBranch size={16} />
                                    {record.attempts.length} attempts
                                </span>
                            </div>

                            <button
                                className="expand-button"
                                onClick={() =>
                                    setExpanded(
                                        expanded === record._id
                                            ? null
                                            : record._id
                                    )
                                }
                            >
                                {expanded === record._id
                                    ? "Hide Details"
                                    : "View Knowledge"
                                }

                                {expanded === record._id
                                    ? <ChevronUp size={18} />
                                    : <ChevronDown size={18} />
                                }
                            </button>

                            {expanded === record._id && (
                                <div className="expanded-details">

                                    <div className="detail-section">
                                        <h4>
                                            <AlertCircle size={17} />
                                            Root Cause
                                        </h4>

                                        <p>
                                            {record.rootCause ||
                                                "Not recorded yet."}
                                        </p>
                                    </div>

                                    <div className="detail-section solution-section">
                                        <h4>
                                            <CircleCheck size={17} />
                                            Solution
                                        </h4>

                                        <p>
                                            {record.solution ||
                                                "No solution recorded."}
                                        </p>

                                        {record.solution && (
                                            <button
                                                className="text-button"
                                                onClick={() =>
                                                    copySolution(record)
                                                }
                                            >
                                                {copied === record._id
                                                    ? <Check size={16} />
                                                    : <Copy size={16} />
                                                }

                                                {copied === record._id
                                                    ? "Copied"
                                                    : "Copy Solution"
                                                }
                                            </button>
                                        )}
                                    </div>

                                    <div className="detail-section">
                                        <h4>
                                            <ShieldCheck size={17} />
                                            Prevention
                                        </h4>

                                        <p>
                                            {record.prevention ||
                                                "No prevention notes."}
                                        </p>
                                    </div>

                                    <div className="saved-time-label">
                                        Estimated time saved:
                                        {" "}{record.timeSaved} minutes
                                    </div>
                                </div>
                            )}

                            <div className="error-card-footer">
                                <button
                                    className="text-button"
                                    onClick={() =>
                                        setActivePage("journey")
                                    }
                                >
                                    <GitBranch size={16} />
                                    Journey
                                </button>

                                <div className="card-actions">
                                    <button
                                        className="icon-button edit-button"
                                        title="Edit error"
                                        aria-label="Edit error"
                                        onClick={() =>
                                            openEditForm(record)
                                        }
                                    >
                                        <Pencil size={17} />
                                    </button>

                                    <button
                                        className="icon-button delete-button"
                                        title="Delete error"
                                        aria-label="Delete error"
                                        onClick={() =>
                                            handleDelete(record)
                                        }
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {showForm && (
                <ErrorForm
                    record={editing}
                    onSave={handleSave}
                    onClose={() => setShowForm(false)}
                />
            )}
        </div>
    );
}

export default ErrorVault;