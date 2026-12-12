import {
    BrainCircuit,
    LayoutDashboard,
    Database,
    Search,
    GitBranch,
    ChartNoAxesCombined,
    Moon,
    Sun
} from "lucide-react";

const menuItems = [
    {
        id: "dashboard",
        label: "Dashboard",
        icon: LayoutDashboard
    },
    {
        id: "vault",
        label: "Error Vault",
        icon: Database
    },
    {
        id: "search",
        label: "Smart Search",
        icon: Search
    },
    {
        id: "journey",
        label: "Debugging Journey",
        icon: GitBranch
    },
    {
        id: "analytics",
        label: "Learning Analytics",
        icon: ChartNoAxesCombined
    }
];

function Sidebar({ activePage, setActivePage, theme, setTheme }) {
    return (
        <aside className="sidebar">
            <div className="brand">
                <div className="brand-icon">
                    <BrainCircuit size={28} />
                </div>

                <div>
                    <h2>FixMemory<span>.</span></h2>
                    <p>Developer Workspace</p>
                </div>
            </div>

            <div className="menu-label">WORKSPACE</div>

            <nav className="navigation">
                {menuItems.map(item => {
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.id}
                            className={`nav-item ${
                                activePage === item.id ? "active" : ""
                            }`}
                            onClick={() => setActivePage(item.id)}
                        >
                            <Icon size={20} />
                            <span>{item.label}</span>
                        </button>
                    );
                })}
            </nav>

            <div className="sidebar-bottom">
                <div className="sidebar-quote">
                    <BrainCircuit size={24} />
                    <h4>Every bug is a lesson.</h4>
                    <p>Build your personal debugging knowledge.</p>
                </div>

                <button
                    className="theme-button"
                    onClick={() =>
                        setTheme(theme === "dark" ? "light" : "dark")
                    }
                >
                    {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
                    {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </button>

                <div className="sidebar-footer">
                    FixMemory v1.0
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;