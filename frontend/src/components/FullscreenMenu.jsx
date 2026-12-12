import { motion, useReducedMotion } from "motion/react";
import { X, ArrowUpRight, BrainCircuit } from "lucide-react";
import { useEffect } from "react";

import AnimatedOrb from "./AnimatedOrb";

const links = [
    { id: "home", name: "Home" },
    { id: "dashboard", name: "Dashboard" },
    { id: "vault", name: "Error Vault" },
    { id: "search", name: "Smart Search" },
    { id: "journey", name: "Debugging Journey" },
    { id: "analytics", name: "Learning Analytics" }
];

function FullscreenMenu({ onClose, onNavigate }) {
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        function handleKey(event) {
            if (event.key === "Escape") {
                onClose();
            }
        }

        window.addEventListener("keydown", handleKey);

        return () => {
            window.removeEventListener("keydown", handleKey);
        };
    }, [onClose]);

    return (
        <motion.div
            className="fullscreen-menu"
            initial={{ opacity: 0, y: reduceMotion ? 0 : -30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.4 }}
        >
            <div className="menu-artwork">

                <div className="landing-brand">
                    <BrainCircuit size={35} />
                    <span>FIXMEMORY</span>
                </div>

                <AnimatedOrb />

                <p>MEMORY IS POWER. / 2026</p>

            </div>

            <div className="menu-content">

                <div className="menu-top">
                    <p>
                        DEVELOPER INTELLIGENCE
                        <br />
                        CAPTURE. LEARN. EVOLVE.
                    </p>

                    <button
                        className="menu-close"
                        aria-label="Close navigation"
                        onClick={onClose}
                        autoFocus
                    >
                        <X size={42} strokeWidth={1} />
                    </button>
                </div>

                <nav
                    className="immersive-links"
                    aria-label="Main navigation"
                >
                    {links.map((link, index) => (
                        <motion.button
                            key={link.id}
                            initial={{
                                opacity: 0,
                                x: reduceMotion ? 0 : 30
                            }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                                delay: reduceMotion ? 0 : index * 0.07
                            }}
                            onClick={() => {
                                onNavigate(link.id);
                                onClose();
                            }}
                        >
                            <span className="link-number">
                                / 0{index + 1}
                            </span>

                            <span className="link-name">
                                {link.name}
                            </span>

                            <ArrowUpRight size={27} />

                        </motion.button>
                    ))}
                </nav>

                <div className="menu-footer">
                    BUILT FOR CURIOUS DEVELOPERS.
                </div>

            </div>
        </motion.div>
    );
}

export default FullscreenMenu;