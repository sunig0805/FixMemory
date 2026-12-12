import { useState, useEffect } from "react";

import {
    motion,
    AnimatePresence,
    useMotionValue,
    useSpring,
    useReducedMotion
} from "motion/react";

import {
    BrainCircuit,
    ArrowUpRight,
    ArrowDown,
    Menu,
    Sun,
    Moon,
    Database,
    Search,
    GitBranch,
    Activity
} from "lucide-react";

import AnimatedOrb from "../components/AnimatedOrb";
import FullscreenMenu from "../components/FullscreenMenu";

import "../Landing.css";

const terminalLines = [
    "> Initializing memory engine...",
    "> Indexing debugging knowledge...",
    "> Searching previous solutions...",
    "> Memory engine ready."
];

const features = [
    {
        number: "01",
        title: "Capture everything.",
        description:
            "Preserve errors, root causes, solutions and prevention notes in your personal knowledge vault.",
        icon: Database,
        page: "vault",
        color: "orange"
    },
    {
        number: "02",
        title: "Never start from zero.",
        description:
            "Find previously solved problems using intelligent keyword similarity matching.",
        icon: Search,
        page: "search",
        color: "blue"
    },
    {
        number: "03",
        title: "Learn from failure.",
        description:
            "Record every debugging attempt and understand the journey behind each solution.",
        icon: GitBranch,
        page: "journey",
        color: "green"
    },
    {
        number: "04",
        title: "Measure your evolution.",
        description:
            "Discover recurring errors, estimated time savings and personalized learning insights.",
        icon: Activity,
        page: "analytics",
        color: "purple"
    }
];

function LandingPage({ onNavigate, theme, setTheme }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [terminalIndex, setTerminalIndex] = useState(0);

    const reduceMotion = useReducedMotion();

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const smoothX = useSpring(mouseX, {
        stiffness: 70,
        damping: 20
    });

    const smoothY = useSpring(mouseY, {
        stiffness: 70,
        damping: 20
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTerminalIndex(previous =>
                (previous + 1) % terminalLines.length
            );
        }, 2200);

        return () => clearInterval(timer);
    }, []);

    function handleMouseMove(event) {
        if (reduceMotion) return;

        mouseX.set(
            (event.clientX - window.innerWidth / 2) * 0.035
        );

        mouseY.set(
            (event.clientY - window.innerHeight / 2) * 0.035
        );
    }

    return (
        <div className={`landing ${theme}`}>

            <section
                className="cinematic-hero"
                onMouseMove={handleMouseMove}
                onMouseLeave={() => {
                    mouseX.set(0);
                    mouseY.set(0);
                }}
            >

                <div className="landing-grain" />

                <header className="landing-header">

                    <button
                        className="landing-brand"
                        onClick={() =>
                            window.scrollTo({ top: 0 })
                        }
                    >
                        <BrainCircuit size={38} />

                        <span>
                            FIXMEMORY
                            <small>INTELLIGENCE SYSTEM</small>
                        </span>
                    </button>

                    <div className="landing-header-actions">

                        <button
                            className="landing-theme"
                            onClick={() =>
                                setTheme(
                                    theme === "dark"
                                        ? "light"
                                        : "dark"
                                )
                            }
                        >
                            {theme === "dark" ? (
                                <>
                                    DAY / <Sun size={19} />
                                </>
                            ) : (
                                <>
                                    NIGHT / <Moon size={19} />
                                </>
                            )}
                        </button>

                        <button
                            className="landing-menu-button"
                            aria-label="Open navigation"
                            aria-expanded={menuOpen}
                            onClick={() => setMenuOpen(true)}
                        >
                            <Menu size={38} strokeWidth={1.2} />
                        </button>

                    </div>

                </header>

                <div className="hero-coordinate">
                    <span>FM / SYSTEM 01</span>
                    <span>DEVELOPER EXPERIENCE</span>
                    <span>DESIGNED TO REMEMBER.</span>
                </div>

                <motion.div
                    className="landing-art"
                    style={{ x: smoothX, y: smoothY }}
                >
                    <AnimatedOrb />
                </motion.div>

                <motion.div
                    className="landing-intro"
                    initial={{
                        opacity: 0,
                        y: reduceMotion ? 0 : 30
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <p className="landing-kicker">
                        YOUR ERRORS. YOUR INTELLIGENCE.
                    </p>

                    <h2>
                        Debug once.
                        <br />
                        Remember forever.
                    </h2>

                    <p className="landing-description">
                        A digital memory for developers.
                        Turn every mistake into knowledge
                        you can use again.
                    </p>

                </motion.div>

                <div className="landing-terminal">

                    <div className="terminal-header">
                        <span />
                        <span />
                        <span />

                        <p>memory-engine.js</p>
                    </div>

                    <div className="terminal-body">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={terminalIndex}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                {terminalLines[terminalIndex]}
                            </motion.p>
                        </AnimatePresence>

                        <span className="terminal-cursor">_</span>
                    </div>

                    <div className="terminal-status">
                        INTERACTIVE SYSTEM PREVIEW
                    </div>

                </div>

                <motion.button
                    className="enter-workspace"
                    whileHover={
                        reduceMotion ? {} : { scale: 1.08 }
                    }
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onNavigate("dashboard")}
                >
                    <ArrowUpRight size={35} strokeWidth={1.5} />

                    <span>
                        ENTER
                        <br />
                        WORKSPACE
                    </span>
                </motion.button>

                <motion.h1
                    className="landing-wordmark"
                    initial={{
                        opacity: 0,
                        y: reduceMotion ? 0 : 80
                    }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 0.9,
                        ease: "easeOut"
                    }}
                >
                    FIXMEMORY
                </motion.h1>

                <div className="landing-bottom-bar">
                    <span>INDEPENDENT DEVELOPER TOOL / 2026</span>

                    <a href="#landing-features">
                        SCROLL TO EXPLORE
                        <ArrowDown size={17} />
                    </a>
                </div>

            </section>

            <section
                className="landing-features"
                id="landing-features"
            >

                <div className="feature-section-heading">

                    <p>01 — THE SYSTEM</p>

                    <h2>
                        Every error has
                        <br />
                        <em>a second life.</em>
                    </h2>

                    <span>
                        Four powerful tools. One intelligent workspace.
                    </span>

                </div>

                <div className="landing-feature-grid">

                    {features.map(feature => {
                        const Icon = feature.icon;

                        return (
                            <motion.button
                                key={feature.number}
                                className={
                                    `landing-feature ${feature.color}`
                                }
                                initial={{
                                    opacity: 0,
                                    y: reduceMotion ? 0 : 40
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                viewport={{ once: true }}
                                whileHover={
                                    reduceMotion ? {} : { y: -8 }
                                }
                                onClick={() =>
                                    onNavigate(feature.page)
                                }
                            >

                                <div className="feature-top">
                                    <span>/ {feature.number}</span>
                                    <ArrowUpRight size={28} />
                                </div>

                                <Icon
                                    className="feature-symbol"
                                    size={80}
                                    strokeWidth={1}
                                />

                                <h3>{feature.title}</h3>

                                <p>{feature.description}</p>

                            </motion.button>
                        );
                    })}

                </div>

            </section>

            <section className="landing-cta">

                <p>02 — YOUR NEXT MOVE</p>

                <h2>
                    Stop repeating.
                    <br />
                    Start remembering.
                </h2>

                <button
                    onClick={() => onNavigate("dashboard")}
                >
                    OPEN FIXMEMORY
                    <ArrowUpRight size={25} />
                </button>

            </section>

            <footer className="landing-footer">
                <span>FIXMEMORY / 2026</span>
                <span>DEBUG. REMEMBER. EVOLVE.</span>
            </footer>

            <AnimatePresence>
                {menuOpen && (
                    <FullscreenMenu
                        onClose={() => setMenuOpen(false)}
                        onNavigate={onNavigate}
                    />
                )}
            </AnimatePresence>

        </div>
    );
}

export default LandingPage;