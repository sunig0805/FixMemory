import {
    Database,
    CircleCheck,
    Clock3,
    Repeat,
    ArrowUpRight,
    Code2,
    Sparkles,
    Plus,
    Search,
    Activity
} from "lucide-react";

import StatCard from "../components/StatCard";

function Dashboard({ stats, errors, setActivePage }) {
    const data = stats || {};

    const total = data.totalErrors || 0;
    const resolved = data.resolved || 0;
    const unresolved = data.unresolved || 0;

    const resolutionRate = total
        ? Math.round((resolved / total) * 100)
        : 0;

    const categories = data.categoryStats || [];

    const maxCount = Math.max(
        1,
        ...categories.map(item => item.count)
    );

    const colors = [
        "#8b5cf6",
        "#38bdf8",
        "#34d399",
        "#fbbf24",
        "#fb7185",
        "#f97316",
        "#818cf8"
    ];

    return (
        <div className="dashboard">

            <div className="page-heading">
                <div>
                    <p className="eyebrow">YOUR WORKSPACE</p>
                    <h1>Dashboard</h1>
                    <p>Track, learn and improve your debugging skills.</p>
                </div>

                <button
                    className="primary-button"
                    onClick={() => setActivePage("vault")}
                >
                    <Plus size={19} />
                    New Error
                </button>
            </div>

            <section className="hero-banner">
                <div className="hero-content">
                    <span className="hero-label">
                        <Sparkles size={15} />
                        YOUR DEBUGGING INTELLIGENCE HUB
                    </span>

                    <h1>
                        Debug once.<br />
                        Remember forever.
                    </h1>

                    <p>
                        Turn every programming error into reusable
                        knowledge and become a better developer.
                    </p>

                    <button
                        className="hero-button"
                        onClick={() => setActivePage("search")}
                    >
                        <Search size={18} />
                        Find a Solution
                        <ArrowUpRight size={17} />
                    </button>
                </div>

                <div className="hero-art">
                    <div className="orbit orbit-one"></div>
                    <div className="orbit orbit-two"></div>
                    <div className="orbit orbit-three"></div>

                    <div className="hero-code">
                        <Code2 size={85} strokeWidth={1.4} />
                    </div>

                    <div className="floating-tag tag-one">
                        &lt;/&gt; Learn
                    </div>

                    <div className="floating-tag tag-two">
                        ✓ Resolved
                    </div>

                    <div className="floating-tag tag-three">
                        Reuse()
                    </div>
                </div>
            </section>

            <div className="stats-grid">
                <StatCard
                    title="Total Errors"
                    value={total}
                    icon={Database}
                    color="purple"
                    description="Your debugging knowledge base"
                />

                <StatCard
                    title="Resolved Errors"
                    value={resolved}
                    icon={CircleCheck}
                    color="green"
                    description={`${resolutionRate}% resolution rate`}
                />

                <StatCard
                    title="Time Saved"
                    value={`${data.totalTimeSaved || 0}m`}
                    icon={Clock3}
                    color="blue"
                    description="Estimated debugging time saved"
                />

                <StatCard
                    title="Solutions Reused"
                    value={data.totalRecurrences || 0}
                    icon={Repeat}
                    color="orange"
                    description="Successful solution reuses"
                />
            </div>

            <div className="dashboard-grid">

                <section className="panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Error Categories</h3>
                            <p>Understand your common problems</p>
                        </div>
                        <Activity size={22} />
                    </div>

                    {categories.length === 0 ? (
                        <div className="empty-state">
                            <Database size={36} />
                            <p>No error data available yet.</p>
                        </div>
                    ) : (
                        <div className="category-chart">
                            {categories.map((item, index) => (
                                <div
                                    className="category-row"
                                    key={item.category}
                                >
                                    <div className="category-label">
                                        <span>{item.category}</span>
                                        <strong>{item.count}</strong>
                                    </div>

                                    <div className="progress-track">
                                        <div
                                            className="progress-fill"
                                            style={{
                                                width: `${
                                                    item.count / maxCount * 100
                                                }%`,
                                                background:
                                                    colors[index % colors.length]
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section className="panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Resolution Overview</h3>
                            <p>Your debugging progress</p>
                        </div>
                    </div>

                    <div className="donut-container">
                        <div
                            className="donut-chart"
                            style={{
                                background: `conic-gradient(
                                    #34d399 ${resolutionRate}%,
                                    var(--track) 0
                                )`
                            }}
                        >
                            <div className="donut-center">
                                <h2>{resolutionRate}%</h2>
                                <p>Resolved</p>
                            </div>
                        </div>
                    </div>

                    <div className="chart-legend">
                        <span>
                            <i className="legend-green"></i>
                            Resolved: {resolved}
                        </span>

                        <span>
                            <i className="legend-gray"></i>
                            Unresolved: {unresolved}
                        </span>
                    </div>
                </section>

            </div>

            <section className="insight-banner">
                <div className="insight-icon">
                    <Sparkles size={26} />
                </div>

                <div>
                    <h3>Learning Insight</h3>

                    <p>
                        {categories.length > 0
                            ? `${categories[0].category} is your most frequent error category. Review its root causes and prevention notes to reduce repeated problems.`
                            : "Start recording your errors to discover useful patterns in your debugging journey."
                        }
                    </p>
                </div>
            </section>

            <section className="panel">
                <div className="panel-heading">
                    <div>
                        <h3>Recent Errors</h3>
                        <p>Your latest debugging activity</p>
                    </div>

                    <button
                        className="text-button"
                        onClick={() => setActivePage("vault")}
                    >
                        View All <ArrowUpRight size={16} />
                    </button>
                </div>

                {errors.length === 0 ? (
                    <div className="empty-state">
                        <Database size={36} />
                        <h4>Your error vault is empty</h4>
                        <p>Add your first error to get started.</p>
                    </div>
                ) : (
                    <div className="recent-list">
                        {errors.slice(0, 5).map(error => (
                            <div
                                className="recent-item"
                                key={error._id}
                            >
                                <div className="recent-icon">
                                    <Code2 size={21} />
                                </div>

                                <div className="recent-details">
                                    <h4>{error.title}</h4>
                                    <p>
                                        {error.technology} · {error.category}
                                    </p>
                                </div>

                                <span
                                    className={`status-badge ${
                                        error.status === "Resolved"
                                            ? "resolved"
                                            : "unresolved"
                                    }`}
                                >
                                    {error.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </section>

        </div>
    );
}

export default Dashboard;