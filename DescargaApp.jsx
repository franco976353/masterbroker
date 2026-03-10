import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone } from 'lucide-react';
import './DescargaApp.css';

export default function DescargaApp() {
    return (
        <section className="app-download-section">
            <div className="container">
                <div className="app-download-card glass-panel electric-border">
                    <div className="app-content">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="app-title">Descargá nuestra <span className="text-electric">App</span></h2>
                            <p className="app-subtitle">
                                Gestioná tus pólizas, realizá cotizaciones y accedé a todos los servicios de +Seguro Argentina desde la palma de tu mano.
                            </p>

                            <div className="store-buttons">
                                <a href="https://play.google.com/store/apps/details?id=app.masseguro.master.com" target="_blank" rel="noopener noreferrer" className="store-btn hover-glow">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Disponible en Google Play" className="store-img" />
                                </a>
                                <a href="https://apps.apple.com/ar/app/seguro-argentina/id6451004789" target="_blank" rel="noopener noreferrer" className="store-btn hover-glow">
                                    <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="Consíguelo en el App Store" className="store-img" />
                                </a>
                            </div>
                        </motion.div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 30, scale: 0.9 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="app-mockup"
                    >
                        <div className="phone-frame hover-glow electric-border">
                            <Smartphone size={80} className="text-electric mockup-icon" />
                            <div className="phone-screen bg-primary">
                                <div className="app-ui">
                                    <div className="app-header"></div>
                                    <div className="app-card"></div>
                                    <div className="app-card"></div>
                                    <div className="app-card"></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
