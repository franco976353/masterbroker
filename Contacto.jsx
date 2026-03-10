import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import './Contacto.css';

export default function Contacto() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [statusMessage, setStatusMessage] = useState({ type: '', text: '' });

    // URL de Formspree para info@masterbroker.com.ar
    const FORMSPREE_URL = "https://formspree.io/f/xeerazpz";

    const handleSubmit = async (e) => {
        e.preventDefault();

        // 1. Validación Anti-Bot (Honeypot)
        // Si el campo invisible fue llenado, es un bot. Simulamos éxito pero no enviamos nada.
        const honeypot = e.target.elements.botcheck?.value;
        if (honeypot) {
            setStatusMessage({ type: 'success', text: '¡Mensaje enviado con éxito!' });
            e.target.reset();
            return;
        }

        // 2. Rate Limiting (Cooldown de 60 segundos entre mensajes)
        const lastSubmitTime = localStorage.getItem('lastFormSubmit');
        const now = new Date().getTime();
        if (lastSubmitTime && (now - parseInt(lastSubmitTime, 10)) < 60000) {
            setStatusMessage({ type: 'error', text: 'Por favor, espera un minuto antes de enviar otro mensaje.' });
            return;
        }

        setIsSubmitting(true);
        setStatusMessage({ type: '', text: '' });

        // Preparar los datos reales para el envío
        const formData = new FormData(e.target);

        try {
            // 3. Envío real a Formspree (o cualquier API de correo)
            const response = await fetch(FORMSPREE_URL, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatusMessage({ type: 'success', text: '¡Mensaje enviado con éxito! Nos contactaremos a la brevedad.' });
                e.target.reset();
                // Guardamos el timestamp para evitar spam de click doble o envíos seguidos
                localStorage.setItem('lastFormSubmit', now.toString());
            } else {
                setStatusMessage({ type: 'error', text: 'Hubo un error al enviar el mensaje. Intenta nuevamente.' });
            }
        } catch (error) {
            setStatusMessage({ type: 'error', text: 'Error de red. Revisa tu conexión a internet.' });
        } finally {
            setIsSubmitting(false);

            // Limpiar mensaje de éxito después de 5 segundos
            setTimeout(() => setStatusMessage({ type: '', text: '' }), 5000);
        }
    };

    return (
        <section id="contacto" className="contacto-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8 }}
                    className="section-header text-center"
                >
                    <h2 className="section-title">Ponete en <span className="text-electric">Contacto</span></h2>
                    <p className="section-subtitle">Estamos listos para asesorarte y encontrar la mejor solución para vos y tu empresa.</p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="form-container"
                >
                    <form className="contacto-form glass-panel electric-border" onSubmit={handleSubmit}>

                        {/* Honeypot Field (Invisible for humans, visible for bots) */}
                        <div style={{ display: 'none' }}>
                            <label htmlFor="botcheck">Filtro de seguridad</label>
                            <input type="text" name="botcheck" id="botcheck" tabIndex="-1" autoComplete="off" />
                        </div>

                        {/* Para Formspree: Enviar copia y configurar el asunto */}
                        <input type="hidden" name="_subject" value="Nuevo contacto desde la web Master Broker" />

                        <div className="form-group">
                            <label htmlFor="nombre">Nombre y Apellido / Empresa</label>
                            <input type="text" id="nombre" name="nombre" required placeholder="Ingresá tu nombre o el de tu empresa" className="form-input" />
                        </div>

                        <div className="form-group-row">
                            <div className="form-group">
                                <label htmlFor="telefono">Teléfono</label>
                                <input type="tel" id="telefono" name="telefono" required placeholder="Ingresá tu teléfono" className="form-input" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Correo electrónico</label>
                                <input type="email" id="email" name="email" required placeholder="Ingresá tu email" className="form-input" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="mensaje">Escribe tu consulta aquí</label>
                            <textarea id="mensaje" name="mensaje" required rows="5" placeholder="¿En qué podemos ayudarte?" className="form-input form-textarea"></textarea>
                        </div>

                        {/* Mensajes de validación o éxito */}
                        {statusMessage.text && (
                            <div className={`status-message ${statusMessage.type === 'error' ? 'text-red-500' : 'text-green-400'}`} style={{ marginBottom: '15px', color: statusMessage.type === 'error' ? '#ff4d4d' : '#4da6ff', fontWeight: 500 }}>
                                {statusMessage.text}
                            </div>
                        )}

                        <button type="submit" className={`submit-btn ${isSubmitting ? 'submitting' : ''}`} disabled={isSubmitting}>
                            <span className="btn-text">{isSubmitting ? 'Enviando...' : 'ENVIAR MENSAJE'}</span>
                            <Send size={18} className="btn-icon" />
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
