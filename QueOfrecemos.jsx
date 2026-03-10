import React from 'react';
import { motion } from 'framer-motion';
import {
    ShieldAlert, UserCheck, Calculator, Laptop, Building2,
    Smartphone, GraduationCap, Briefcase, GitMerge, FileSignature,
    Car, HeartHandshake
} from 'lucide-react';
import './QueOfrecemos.css';

const beneficios = [
    { text: 'Asesoramiento técnico de riesgos', icon: <ShieldAlert size={28} /> },
    { text: 'Atención personalizada', icon: <UserCheck size={28} /> },
    { text: 'Cotizador Automotor Multi Compañía', icon: <Calculator size={28} /> },
    { text: 'Plataforma online de gestión', icon: <Laptop size={28} /> },
    { text: 'Alianzas con aseguradoras líderes', icon: <Building2 size={28} /> },
    { text: 'APP +Seguro Argentina', icon: <Smartphone size={28} /> },
    { text: 'Capacitaciones', icon: <GraduationCap size={28} /> },
    { text: 'Soporte comercial', icon: <Briefcase size={28} /> },
    { text: 'Canales alternativos', icon: <GitMerge size={28} /> },
    { text: 'Rúbrica Digital SSN', icon: <FileSignature size={28} /> }
];

export default function QueOfrecemos() {
    return (
        <section id="que-ofrecemos" className="que-ofrecemos-section">
            <div className="container">

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8 }}
                    className="section-header text-center"
                >
                    <h2 className="section-title">Qué <span className="text-electric">Ofrecemos</span></h2>
                    <p className="section-subtitle">Soluciones integrales diseñadas para el productor de seguros actual y futuro.</p>
                </motion.div>

                {/* Benefits Grid */}
                <div className="beneficios-grid mb-5">
                    {beneficios.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                            className="beneficio-card glass-panel hover-glow"
                        >
                            <div className="beneficio-icon text-electric">{item.icon}</div>
                            <span className="beneficio-text">{item.text}</span>
                        </motion.div>
                    ))}
                </div>

                {/* Categories: Patrimoniales vs Vida */}
                <h3 className="section-subtitle text-center mb-5" id="negocios">Ofrecemos dos tipos de negocios</h3>

                <div className="negocios-container">
                    {/* Seguros Patrimoniales */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="negocio-card glass-panel electric-border premium-lift"
                    >
                        <div className="negocio-header">
                            <Car size={36} className="text-electric mr-3" />
                            <h4>Seguros Patrimoniales</h4>
                        </div>
                        <ul className="negocio-list">
                            <li>Asesoramiento técnico de riesgos y cotizaciones a cargo de nuestros especialistas por ramos.</li>
                            <li>Atención personalizada en siniestros, cobranzas y administración.</li>
                            <li>Cotizador/Emisor de Seguro Automotor Multi Compañía.</li>
                            <li>Plataforma on-line de gestión comercial y administrativa con información actualizada.</li>
                            <li>Alianzas con las principales compañías aseguradoras del mercado.</li>
                            <li>Nueva APP +Seguro Argentina, exclusiva para clientes de productores.</li>
                            <li>Capacitaciones técnicas y de práctica profesional.</li>
                            <li>Soporte Comercial para el desarrollo de nuevos negocios, programas para nichos específicos, campañas y segmentos.</li>
                            <li>Canales de Comercialización alternativos: concesionarias de automóviles, grupos de afinidad, grandes riesgos, etc.</li>
                            <li>Rúbrica Digital SSN.</li>
                        </ul>
                    </motion.div>

                    {/* Vida y Ahorro */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="negocio-card glass-panel electric-border premium-lift"
                    >
                        <div className="negocio-header">
                            <HeartHandshake size={36} className="text-metallic mr-3" />
                            <h4>Vida & Ahorro</h4>
                        </div>
                        <ul className="negocio-list">
                            <li>Master Broker Life & Investment es una unidad de negocios exclusiva para comercializar seguros de Vida Individual y Planificación Financiera para familias y empresas.</li>
                            <li>Ofrecemos un plan de Carrera para personas interesadas en formarse como Asesores Profesionales en Seguros de Vida e Inversión, permitiéndoles generar su propio negocio.</li>
                            <li>Capacitación Técnica Online y Presencial a productores que deseen ampliar su línea de asesoramiento, generar más oportunidades, potenciar su cartera y/o incrementar su nivel de ingresos.</li>
                            <li>Acompañamiento en el diseño del plan de acción para la generación de prospectos, técnicas de venta y seguimiento permanente para el logro de objetivos.</li>
                            <li>Los mejores productos del mercado en Seguros de Vida Individual, Protección Familiar y Societaria y Ahorro y Capitalización.</li>
                            <li>Agencia Acreditada en Zurich International Life. Plataforma Web con acceso a tutoriales, manuales de producto y toda la información necesaria para el negocio.</li>
                            <li>Atención personalizada en siniestros, cobranzas y administración.</li>
                            <li>Alianzas con las principales compañías aseguradoras del mercado.</li>
                            <li>Soporte Comercial para el desarrollo de nuevos negocios, programas para nichos específicos, campañas y segmentos.</li>
                        </ul>
                    </motion.div>
                </div>

            </div>
        </section>
    );
}
