import React from 'react';
import { motion } from 'framer-motion';
import './Hero.css';

export default function Hero() {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-content">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="hero-title"
                >
                    Liderazgo y <span className="text-electric">Confianza</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="hero-subtitle"
                >
                    Protegiendo tu patrimonio y asegurando el futuro de tu empresa con solidez y respaldo.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <a href="#contacto" className="cta-button">
                        Descubrí más
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
