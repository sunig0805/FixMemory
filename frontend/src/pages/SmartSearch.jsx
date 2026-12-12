import { useState } from "react";

import {
    Search,
    Sparkles,
    BrainCircuit,
    CircleCheck,
    Clock3,
    Repeat,
    Copy,
    Check,
    ShieldCheck,
    AlertCircle
} from "lucide-react";

import {
    searchErrors,
    recordRecurrence
} from "../services/api";

function SmartSearch({ refreshData }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [copied, setCopied] = useState(null);
    const [selected, setSelected] = useState(null);
    const [reuseTime, setReuseTime] = useState("");
    const [saving, setSaving] = useState(false);

    async function handleSearch(event) {
        event.preventDefault();

        if (!selected?._id) {
    setError("Please select a solution first.");
    return;
}
        if (!query.trim()) return;

        try {
            setLoading(true);
            setError("");
            setMessage("");
            setResults([]);

            const response = await searchErrors(query);

            setResults(response.data);
            setSearched(true);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to search errors."
            );
        } finally {
            setLoading(false);
        }
    }

    async function copySolution(record) {
        try {
            await navigator.clipboard.writeText(record.solution);
            setCopied(record._id);

            setTimeout(() => setCopied(null), 2000);
        } catch {
            setError("Unable to copy the solution.");
        }
    }

    async function handleReuse(event) {
        event.preventDefault();

        const time = Number(reuseTime);

        if (!Number.isFinite(time) || time <= 0) {
            setError("Enter a valid time greater than zero.");
            return;
        }

        try {
            setSaving(true);
            setError("");
            setMessage("");

            const response = await recordRecurrence(
                selected._id,
                time
            );

            const saved = Math.max(
                0,
                response.data.timeSpent - time
            );

            setResults(previous =>
                previous.map(record =>
                    record._id === selected._id
                        ? {
                            ...response.data,
                            similarity: record.similarity
                        }
                        : record
                )
            );

            setMessage(
                `Solution reused successfully! Estimated time saved: ${saved} minutes.`
            );

            setSelected(null);
            setReuseTime("");

            await refreshData();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to record solution reuse."
            );
        } finally {
            setSaving(false);
        }
    }

    function getMatchLabel(score) {
        if (score >= 75) return "Strong Match";
        if (score >= 40) return "Possible Match";
        return "Partial Match";
    }

    function getMatchColor(score) {
        if (score >= 75) return "#34d399";
        if (score >= 40) return "#38bdf8";
        return "#fbbf24";
    }

    return (
        <div className="smart-search-page">

            <div className="page-heading">
                <div>
                    <p className="eyebrow">KNOWLEDGE DISCOVERY</p>
                    <h1>Smart Search</h1>
                    <p>Find solutions from your past experiences.</p>
                </div>
            </div>

            <section className="search-hero">

                <div className="search-brain">
                    <BrainCircuit size={48} />
                </div>

                <span className="hero-label">
                    <Sparkles size={16} />
                    INTELLIGENT ERROR MATCHING
                </span>

                <h2>Seen this error before?</h2>

                <p>
                    Paste your error message and discover similar
                    problems you have already solved.
                </p>

                <form
                    className="smart-search-form"
                    onSubmit={handleSearch}
                >
                    <textarea
                        value={query}
                        onChange={event =>
                            setQuery(event.target.value)
                        }
                        placeholder="Paste your error message here..."
                        aria-label="Error message to match"
                        rows={4}
                        required
                    />

                    <button
                        className="primary-button"
                        type="submit"
                        disabled={loading || !query.trim()}
                    >
                        <Search size={19} />

                        {loading
                            ? "Finding matches..."
                            : "Find Similar Errors"}
                    </button>
                </form>

                <div className="search-method">
                    <Sparkles size={15} />
                    Powered by Jaccard keyword similarity
                </div>
            </section>

            {error && (
                <div className="error-alert" role="alert">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            {message && (
                <div className="success-alert" role="status">
                    <CircleCheck size={18} />
                    {message}
                </div>
            )}

            {!searched && !loading && (
                <section className="panel search-guide">
                    <h3>How Smart Search works</h3>

                    <div className="search-steps">
                        <div>
                            <span>01</span>
                            <h4>Paste an error</h4>
                            <p>Enter your current error message.</p>
                        </div>

                        <div>
                            <span>02</span>
                            <h4>Find matches</h4>
                            <p>Compare it with resolved errors.</p>
                        </div>

                        <div>
                            <span>03</span>
                            <h4>Reuse knowledge</h4>
                            <p>Apply a solution and track time saved.</p>
                        </div>
                    </div>
                </section>
            )}

            {searched && !loading && (
                <div className="search-results">

                    <div className="panel-heading">
                        <div>
                            <h3>Matching Solutions</h3>
                            <p>{results.length} matches found</p>
                        </div>
                    </div>

                    {results.length === 0 ? (
                        <div className="panel empty-state">
                            <Search size={42} />
                            <h3>No matching solutions found</h3>

                            <p>
                                Try different keywords or save this
                                error to your vault.
                            </p>
                        </div>
                    ) : (
                        results.map(record => (
                            <article
                                className="match-card"
                                key={record._id}
                            >
                                <div className="match-header">
                                    <div>
                                        <span
                                            className="match-label"
                                            style={{
                                                color: getMatchColor(
                                                    record.similarity
                                                )
                                            }}
                                        >
                                            {getMatchLabel(
                                                record.similarity
                                            )}
                                        </span>

                                        <h3>{record.title}</h3>

                                        <p>
                                            {record.technology}
                                            {" · "}
                                            {record.category}
                                        </p>
                                    </div>

                                    <div
                                        className="match-score"
                                        style={{
                                            color: getMatchColor(
                                                record.similarity
                                            )
                                        }}
                                    >
                                        <strong>
                                            {record.similarity}%
                                        </strong>

                                        <span>Similarity</span>
                                    </div>
                                </div>

                                <div className="progress-track">
                                    <div
                                        className="progress-fill"
                                        style={{
                                            width:
                                                `${record.similarity}%`,
                                            background: getMatchColor(
                                                record.similarity
                                            )
                                        }}
                                    />
                                </div>

                                <pre className="error-code">
                                    {record.errorMessage}
                                </pre>

                                <div className="detail-section">
                                    <h4>Root Cause</h4>

                                    <p>
                                        {record.rootCause ||
                                            "Not recorded."}
                                    </p>
                                </div>

                                <div className="detail-section solution-section">
                                    <h4>
                                        <CircleCheck size={18} />
                                        Saved Solution
                                    </h4>

                                    <p>{record.solution}</p>
                                </div>

                                {record.prevention && (
                                    <div className="detail-section">
                                        <h4>
                                            <ShieldCheck size={18} />
                                            Prevention
                                        </h4>

                                        <p>{record.prevention}</p>
                                    </div>
                                )}

                                <div className="error-card-metrics">
                                    <span>
                                        <Clock3 size={16} />
                                        Original time:
                                        {" "}{record.timeSpent} min
                                    </span>

                                    <span>
                                        <Repeat size={16} />
                                        {record.recurrenceCount} reuses
                                    </span>
                                </div>

                                <div className="match-actions">
                                    <button
                                        className="secondary-button"
                                        onClick={() =>
                                            copySolution(record)
                                        }
                                    >
                                        {copied === record._id
                                            ? <Check size={17} />
                                            : <Copy size={17} />}

                                        {copied === record._id
                                            ? "Copied"
                                            : "Copy Solution"}
                                    </button>

                                    <button
                                        className="primary-button"
                                        onClick={() => {
                                            setSelected(record);
                                            setReuseTime("");
                                            setError("");
                                        }}
                                    >
                                        <Repeat size={17} />
                                        This Solution Worked
                                    </button>
                                </div>
                            </article>
                        ))
                    )}
                </div>
            )}

            {selected && (
                <div className="modal-overlay">
                    <div
                        className="form-modal small-modal"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="reuse-title"
                    >
                        <h2 id="reuse-title">
                            Record Solution Reuse
                        </h2>

                        <p>{selected.title}</p>

                        <div className="detail-section">
                            Original debugging time:
                            {" "}{selected.timeSpent} minutes
                        </div>

                        <form onSubmit={handleReuse}>
                            <div className="form-group">
                                <label htmlFor="reuseTime">
                                    Time taken this time (minutes)
                                </label>

                                <input
                                    id="reuseTime"
                                    type="number"
                                    min="0.01"
                                    step="any"
                                    value={reuseTime}
                                    onChange={event =>
                                        setReuseTime(event.target.value)
                                    }
                                    required
                                />
                            </div>

                            {reuseTime && (
                                <div className="success-alert">
                                    Estimated time saved:
                                    {" "}
                                    {Math.max(
                                        0,
                                        selected.timeSpent -
                                        Number(reuseTime)
                                    )} minutes
                                </div>
                            )}

                            {error && (
                                <div className="error-alert">
                                    {error}
                                </div>
                            )}

                            <div className="modal-actions">
                                <button
                                    type="button"
                                    className="secondary-button"
                                    disabled={saving}
                                    onClick={() => setSelected(null)}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="primary-button"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : "Confirm Reuse"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}

export default SmartSearch;