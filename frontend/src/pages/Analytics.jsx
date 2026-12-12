import {
    Activity,
    Clock3,
    GitBranch,
    Repeat,
    Lightbulb,
    TrendingUp,
    Trophy,
    Target,
    Database
} from "lucide-react";

import StatCard from "../components/StatCard";

function Analytics({ stats, errors }) {
    const data = stats || {};

    const total = data.totalErrors || 0;
    const resolved = data.resolved || 0;
    const unresolved = data.unresolved || 0;
    const timeSaved = data.totalTimeSaved || 0;
    const categories = data.categoryStats || [];

    const resolutionRate = total
        ? Math.round(resolved / total * 100)
        : 0;

    const preventionCount = errors.filter(
        record => record.prevention?.trim()
    ).length;

    const preventionRate = total
        ? Math.round(preventionCount / total * 100)
        : 0;

    const knowledgeHealth = Math.round(
        (resolutionRate + preventionRate) / 2
    );

    const maxCount = Math.max(
        1,
        ...categories.map(item => item.count)
    );

    const topReused = [...errors]
        .filter(record => record.recurrenceCount > 0)
        .sort((a, b) =>
            b.recurrenceCount - a.recurrenceCount
        )
        .slice(0, 5);

    const colors = [
        "#8b5cf6",
        "#38bdf8",
        "#34d399",
        "#fbbf24",
        "#fb7185",
        "#f97316",
        "#818cf8"
    ];

    const recommendations = [];

    if (categories.length > 0) {
        recommendations.push(
            `Focus on ${categories[0].category} errors. Review their root causes and recurring problems.`
        );
    }

    if (unresolved > 0) {
        recommendations.push(
            `Complete solutions for your ${unresolved} unresolved error records.`
        );
    }

    if (preventionCount < total) {
        recommendations.push(
            "Add prevention notes to records that do not have them."
        );
    }

    if (data.failedAttempts > 0) {
        recommendations.push(
            "Review previous failed attempts before debugging similar problems."
        );
    }

    if (recommendations.length === 0) {
        recommendations.push(
            total === 0
                ? "Start recording errors to generate learning recommendations."
                : "Continue documenting new errors and reusing successful solutions."
        );
    }

    return (
        <div className="analytics-page">

            <div className="page-heading">
                <div>
                    <p className="eyebrow">
                        DEVELOPER GROWTH
                    </p>

                    <h1>Learning Analytics</h1>

                    <p>
                        Understand your debugging patterns
                        and measure your progress.
                    </p>
                </div>
            </div>

            <section className="analytics-banner">
                <div className="analytics-banner-icon">
                    <TrendingUp size={45} />
                </div>

                <div>
                    <h2>Learn. Improve. Repeat.</h2>

                    <p>
                        Transform your debugging history
                        into meaningful learning insights.
                    </p>
                </div>
            </section>

            <div className="stats-grid">

                <StatCard
                    title="Knowledge Health"
                    value={`${knowledgeHealth}%`}
                    icon={Activity}
                    color="green"
                    description="Resolution and prevention coverage"
                />

                <StatCard
                    title="Time Recovered"
                    value={`${(timeSaved / 60).toFixed(1)}h`}
                    icon={Clock3}
                    color="blue"
                    description={`${timeSaved} estimated minutes saved`}
                />

                <StatCard
                    title="Failed Attempts"
                    value={data.failedAttempts || 0}
                    icon={GitBranch}
                    color="red"
                    description="Lessons from unsuccessful approaches"
                />

                <StatCard
                    title="Solution Reuses"
                    value={data.totalRecurrences || 0}
                    icon={Repeat}
                    color="orange"
                    description="Recorded successful solution reuses"
                />

            </div>

            <div className="dashboard-grid">

                <section className="panel">
                    <div className="panel-heading">
                        <div>
                            <h3>Error Frequency</h3>
                            <p>Records and repeated occurrences</p>
                        </div>

                        <Activity size={22} />
                    </div>

                    {categories.length === 0 ? (
                        <div className="empty-state">
                            <Database size={36} />
                            <p>No category data yet.</p>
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
                                                    item.count /
                                                    maxCount * 100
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
                            <h3>Knowledge Health</h3>
                            <p>Documentation and resolution</p>
                        </div>

                        <Target size={22} />
                    </div>

                    <div className="donut-container">
                        <div
                            className="donut-chart"
                            style={{
                                background: `conic-gradient(
                                    #8b5cf6 ${knowledgeHealth}%,
                                    var(--track) 0
                                )`
                            }}
                        >
                            <div className="donut-center">
                                <h2>{knowledgeHealth}%</h2>
                                <p>Health Score</p>
                            </div>
                        </div>
                    </div>

                    <div className="health-metrics">
                        <div className="category-label">
                            <span>Resolution Rate</span>
                            <strong>{resolutionRate}%</strong>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${resolutionRate}%`,
                                    background: "#34d399"
                                }}
                            />
                        </div>

                        <div className="category-label">
                            <span>Prevention Coverage</span>
                            <strong>{preventionRate}%</strong>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{
                                    width: `${preventionRate}%`,
                                    background: "#38bdf8"
                                }}
                            />
                        </div>
                    </div>

                    <p className="metric-note">
                        Health score is the average of resolution
                        rate and prevention coverage.
                    </p>
                </section>

            </div>

            <section className="panel">
                <div className="panel-heading">
                    <div>
                        <h3>Most Valuable Solutions</h3>
                        <p>Your most frequently reused knowledge</p>
                    </div>

                    <Trophy size={23} />
                </div>

                {topReused.length === 0 ? (
                    <div className="empty-state">
                        <Trophy size={38} />

                        <p>
                            Reuse a solution through Smart Search
                            to discover your most valuable records.
                        </p>
                    </div>
                ) : (
                    <div className="valuable-list">
                        {topReused.map((record, index) => (
                            <div
                                className="valuable-item"
                                key={record._id}
                            >
                                <div className="rank-number">
                                    {index + 1}
                                </div>

                                <div className="recent-details">
                                    <h4>{record.title}</h4>
                                    <p>{record.technology}</p>
                                </div>

                                <div className="valuable-metric">
                                    <strong>
                                        {record.recurrenceCount}
                                    </strong>
                                    <span>Reuses</span>
                                </div>

                                <div className="valuable-metric">
                                    <strong>
                                        {record.timeSaved}m
                                    </strong>
                                    <span>Saved</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            <section className="learning-roadmap">
                <div className="panel-heading">
                    <div>
                        <h3>Your Learning Roadmap</h3>
                        <p>Recommendations based on your records</p>
                    </div>

                    <Lightbulb size={27} />
                </div>

                {recommendations.map((item, index) => (
                    <div
                        className="roadmap-item"
                        key={index}
                    >
                        <div className="roadmap-number">
                            {String(index + 1).padStart(2, "0")}
                        </div>

                        <p>{item}</p>
                    </div>
                ))}
            </section>

        </div>
    );
}

export default Analytics;