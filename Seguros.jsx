import React from 'react';
import { motion } from 'framer-motion';
import './Seguros.css';

const seguros = [
    {
        title: 'Automotor',
        description: 'Nuestro equipo de expertos te brindará un asesoramiento personalizado y las últimas novedades del ramo, además de contar con un sistema multicotizador online con las mejores aseguradoras del país.',
        image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80'
    },
    {
        title: 'Riesgos Varios',
        description: 'El equipo de riesgos varios te ofrecerá soluciones integrales en seguros de Hogar, Comercio, Consorcio, Responsabilidad Civil y riesgos especiales para personas y empresas.',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
    },
    {
        title: 'Cauciones',
        description: 'Un seguro de caución se enfoca en garantizar el cumplimiento de compromisos, ya sea en el ámbito legal, contractual o administrativo. No te quedes con ninguna duda, consultá a nuestro equipo.',
        image: '/assets/images/caucion.png'
    },
    {
        title: 'ART (Riesgos del Trabajo)',
        description: 'Se trata de una cobertura obligatoria que brinda tranquilidad al empleador y protege al empleado ante accidentes ocurridos en el lugar de trabajo, in-itínere o enfermedades profesionales.',
        image: '/assets/images/art.png'
    },
    {
        title: 'Agrícolas',
        description: 'Una herramienta esencial para mitigar riesgos económicos que podrían surgir por un evento que cause pérdidas en la producción o en el valor de los cultivos. Somos uno de los brokers líderes en riesgos agrícolas.',
        image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80'
    },
    {
        title: 'Vida, Ahorro e Inversión',
        description: 'Ampliá la oferta a tus clientes, integrando patrimoniales y vida. Ayudalos a hacer crecer su capital con los productos de ahorro, protección e inversión de Zurich. Te acompañamos paso a paso.',
        image: '/assets/images/segurosdevida.jpg'
    }
];

export default function Seguros() {
    return (
        <section id="seguros" className="seguros-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8 }}
                    className="section-header text-center"
                >
                    <h2 className="section-title">Nuestros <span className="text-electric">Seguros</span></h2>
                    <p className="section-subtitle">Opciones pensadas para brindarte la mejor cobertura y tranquilidad.</p>
                </motion.div>

                <div className="seguros-grid">
                    {seguros.map((seguro, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            className="seguro-card hover-glow"
                        >
                            <div className="seguro-image-container">
                                <img src={seguro.image} alt={seguro.title} className="seguro-image" />
                                <div className="seguro-overlay"></div>
                            </div>
                            <div className="seguro-content">
                                <h3 className="seguro-title">{seguro.title}</h3>
                                <p className="seguro-desc">{seguro.description}</p>
                                <div className="seguro-highlight"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
