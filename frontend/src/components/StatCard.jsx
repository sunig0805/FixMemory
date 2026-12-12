function StatCard({ title, value, icon: Icon, color, description }) {
    return (
        <div className={`stat-card ${color}`}>
            <div className="stat-top">
                <div className="stat-icon">
                    <Icon size={23} />
                </div>
            </div>

            <p className="stat-title">{title}</p>

            <h2 className="stat-value">{value}</h2>

            <p className="stat-description">
                {description}
            </p>
        </div>
    );
}

export default StatCard;