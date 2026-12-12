import { useState, useEffect, useCallback } from "react";

import {
    RefreshCw,
    AlertCircle,
    BrainCircuit,
    CircleCheck,
    Home
} from "lucide-react";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import ErrorVault from "./pages/ErrorVault";
import SmartSearch from "./pages/SmartSearch";
import DebuggingJourney from "./pages/DebuggingJourney";
import Analytics from "./pages/Analytics";
import LandingPage from "./pages/LandingPage";

import { getErrors, getStats } from "./services/api";

import "./App.css";
import "./Workspace.css";

function App() {
    const [activePage, setActivePage] = useState("home");

    const [theme, setTheme] = useState(
        () => localStorage.getItem("fixmemory-theme") || "dark"
    );

    const [errors, setErrors] = useState([]);
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [apiError, setApiError] = useState("");

    // Retrieve records and statistics from the backend

    const refreshData = useCallback(async () => {
        try {
            setRefreshing(true);
            setApiError("");

            const [errorsResponse, statsResponse] =
                await Promise.all([
                    getErrors(),
                    getStats()
                ]);

            setErrors(errorsResponse.data);
            setStats(statsResponse.data);

        } catch (err) {
            setApiError(
                err.response?.data?.message ||
                "Unable to connect to the backend. Make sure the server is running."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    // Load application data

 useEffect(() => {
    let cancelled = false;

    async function loadData() {
        try {
            const [errorsResponse, statsResponse] =
                await Promise.all([
                    getErrors(),
                    getStats()
                ]);

            if (!cancelled) {
                setErrors(errorsResponse.data);
                setStats(statsResponse.data);
                setApiError("");
            }
        } catch (err) {
            if (!cancelled) {
                setApiError(
                    err.response?.data?.message ||
                    "Unable to connect to the backend. Make sure the server is running."
                );
            }
        } finally {
            if (!cancelled) {
                setLoading(false);
            }
        }
    }

    loadData();

    return () => {
        cancelled = true;
    };
}, []);

    // Save the selected theme

    useEffect(() => {
        localStorage.setItem("fixmemory-theme", theme);
    }, [theme]);

    // Return to the top when switching pages

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "instant"
        });
    }, [activePage]);

    // Render the selected workspace page

    function renderPage() {
        switch (activePage) {
            case "vault":
                return (
                    <ErrorVault
                        errors={errors}
                        refreshData={refreshData}
                        setActivePage={setActivePage}
                    />
                );

            case "search":
                return (
                    <SmartSearch
                        refreshData={refreshData}
                    />
                );

            case "journey":
                return (
                    <DebuggingJourney
                        errors={errors}
                        refreshData={refreshData}
                    />
                );

            case "analytics":
                return (
                    <Analytics
                        stats={stats}
                        errors={errors}
                    />
                );

            default:
                return (
                    <Dashboard
                        stats={stats}
                        errors={errors}
                        setActivePage={setActivePage}
                    />
                );
        }
    }

    // Cinematic landing page

    if (activePage === "home") {
        return (
            <LandingPage
                onNavigate={setActivePage}
                theme={theme}
                setTheme={setTheme}
            />
        );
    }

    // Developer workspace

    return (
        <div className={`app ${theme}`}>

            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
                theme={theme}
                setTheme={setTheme}
            />

            <main className="main-content">

                <header className="topbar">

                    <div className="topbar-title">
                        <BrainCircuit size={20} />

                        <span>
                            Developer Intelligence Workspace
                        </span>
                    </div>

                    <div className="topbar-actions">

                        <span className="connection-status">

                            <span
                                className={`connection-dot ${
                                    loading || refreshing
                                        ? "pending"
                                        : apiError
                                            ? "offline"
                                            : "online"
                                }`}
                            />

                            {loading
                                ? "Connecting"
                                : refreshing
                                    ? "Refreshing"
                                    : apiError
                                        ? "Disconnected"
                                        : "Connected"}

                        </span>

                        <button
                            className="icon-button"
                            aria-label="Refresh data"
                            title="Refresh data"
                            onClick={refreshData}
                            disabled={loading || refreshing}
                        >
                            <RefreshCw
                                size={19}
                                className={
                                    loading || refreshing
                                        ? "spinning"
                                        : ""
                                }
                            />
                        </button>

                        <button
                            className="icon-button"
                            title="Return to homepage"
                            aria-label="Return to homepage"
                            onClick={() => setActivePage("home")}
                        >
                            <Home size={19} />
                        </button>

                        <button
                            className="profile-avatar"
                            title="FixMemory homepage"
                            aria-label="FixMemory homepage"
                            onClick={() => setActivePage("home")}
                            style={{ border: "none" }}
                        >
                            FM
                        </button>

                    </div>

                </header>

                <div className="page-content">

                    {apiError && (
                        <div
                            className="error-alert"
                            role="alert"
                        >
                            <AlertCircle size={20} />

                            <span>{apiError}</span>

                            <button
                                className="secondary-button"
                                onClick={refreshData}
                                disabled={refreshing}
                            >
                                {refreshing
                                    ? "Retrying..."
                                    : "Retry"}
                            </button>
                        </div>
                    )}

                    {loading ? (
                        <div className="loading-screen">

                            <BrainCircuit size={55} />

                            <div className="loader" />

                            <h3>Loading FixMemory</h3>

                            <p>
                                Preparing your developer workspace...
                            </p>

                        </div>
                    ) : (
                        <div
                            className="page-animation"
                            key={activePage}
                        >
                            {renderPage()}
                        </div>
                    )}

                    <footer className="main-footer">

                        <span>
                            FixMemory — Debug once. Remember forever.
                        </span>

                        <span>
                            <CircleCheck size={15} />
                            Built for developers
                        </span>

                    </footer>

                </div>

            </main>

        </div>
    );
}

export default App;