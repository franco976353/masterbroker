import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShieldCheck } from 'lucide-react';
import './QueHacemos.css';

const socios = [
    { nombre: 'Gonzalo Castellanos', empresa: 'Castellanos & Asociados Broker S.A.' },
    { nombre: 'Pablo Castellanos', empresa: 'Castellanos & Asociados Broker S.A.' },
    { nombre: 'Nicolás Spalding', empresa: 'United Brokers S.A.' },
    { nombre: 'Alejandro Alvarez Ochoa', empresa: 'Alvarez Amuchástegui S.A.' },
    { nombre: 'Sebastián Alvarez Ochoa', empresa: 'Alvarez Amuchástegui S.A.' }
];

export default function QueHacemos() {
    return (
        <section id="que-hacemos" className="que-hacemos-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="section-header text-center"
                >
                    <h2 className="section-title">¿Qué <span className="text-electric">Hacemos?</span></h2>
                    <p className="section-subtitle">
                        Somos una empresa dedicada a la Administración de Cartera de Productores Asesores y Seguros.
                    </p>
                </motion.div>

                <div className="content-grid mb-5">
                    {/* Confianza Block */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="info-block glass-panel electric-border"
                    >
                        <div className="block-icon">
                            <ShieldCheck size={40} className="text-electric" />
                        </div>
                        <h3>Confianza</h3>
                        <p className="highlight-text">
                            GRACIAS A LA CONFIANZA DE LOS PRODUCTORES QUE NOS HAN ELEGIDO COMO ALIADOS COMERCIALES,
                            ESTAMOS POSICIONADOS COMO UN ORGANIZADOR LÍDER DE ARGENTINA.
                        </p>
                        <div className="image-container hover-glow">
                            <img src="/assets/images/confianza-empresarial.png" alt="Confianza Empresarial" className="block-image" />
                            <div className="image-overlay"></div>
                        </div>
                    </motion.div>

                    {/* Quiénes Somos Block */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="info-block glass-panel electric-border"
                        id="quienes-somos"
                    >
                        <div className="block-icon">
                            <Users size={40} className="text-electric" />
                        </div>
                        <h3>Quiénes Somos</h3>
                        <p className="description-text">
                            Somos el resultado de una alianza estratégica conformada por tres organizaciones de extensa trayectoria.
                            Gracias a esta unión, basada en la confianza mutua, hemos conseguido una sinergia empresarial que
                            potencia día a día nuestro negocio, la calidad de servicio, el desarrollo tecnológico, el aprendizaje
                            mutuo y el trabajo colaborativo. Todo esto nos permite, además, obtener excelentes beneficios para los
                            productores que confían en nosotros.
                        </p>
                        <div className="socios-list">
                            <h4>Nuestros Socios</h4>
                            <ul id="socios">
                                {socios.map((socio, idx) => (
                                    <motion.li
                                        key={idx}
                                        whileHover={{ x: 10, color: 'var(--accent-metallic)' }}
                                        className="socio-item"
                                    >
                                        <span className="socio-name">{socio.nombre}</span>
                                        <span className="socio-company">{socio.empresa}</span>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
