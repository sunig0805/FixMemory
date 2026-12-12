import { motion, useReducedMotion } from "motion/react";

function AnimatedOrb() {
    const reduceMotion = useReducedMotion();

    return (
        <div className="orb-scene" aria-hidden="true">

            <div className="orb-halo" />

            <motion.div
                className="memory-orb"
                animate={reduceMotion ? {} : {
                    rotateX: [15, 35, 15],
                    rotateY: [0, 180, 360]
                }}
                transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear"
                }}
            >
                {Array.from({ length: 12 }, (_, index) => (
                    <div
                        key={index}
                        className="metal-ring"
                        style={{
                            transform: `rotateY(${index * 15}deg)`
                        }}
                    />
                ))}

                <div className="orb-core" />
            </motion.div>

            <div className="orb-caption">
                FIG. 01 — THE MEMORY ENGINE
            </div>

        </div>
    );
}

export default AnimatedOrb;