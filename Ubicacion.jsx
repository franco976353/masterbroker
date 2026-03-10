import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import './Ubicacion.css';

export default function Ubicacion() {
    return (
        <section id="ubicacion" className="ubicacion-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8 }}
                    className="section-header text-center"
                >
                    <h2 className="section-title">Nuestra <span className="text-electric">Ubicación</span></h2>
                    <p className="section-subtitle">Vení a conocernos a nuestras oficinas centrales en el corazón de la ciudad.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="map-container glass-panel electric-border"
                >
                    <div className="map-badge">
                        <MapPin size={24} className="text-electric mr-2" />
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontWeight: 'bold' }}>Master Broker S.A.</span>
                            <span style={{ fontSize: '0.9em', color: 'var(--text-muted)' }}>Reconquista 672 piso 9, Ciudad de Buenos Aires</span>
                        </div>
                    </div>
                    <iframe
                        src="https://maps.google.com/maps?q=-34.5999603,-58.372727&t=&z=15&ie=UTF8&iwloc=&output=embed"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="map-iframe"
                        title="Ubicación Master Broker"
                    ></iframe>
                </motion.div>
            </div>
        </section>
    );
}
