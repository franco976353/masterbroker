import React from 'react';
import { Instagram, Facebook, Linkedin, ShieldCheck, HelpCircle, Landmark } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3 className="footer-logo text-gradient mb-4">Master Broker S.A.</h3>
                        <p className="footer-desc">
                            Organizador Líder de Argentina. Administración de Cartera de Productores Asesores y Seguros corporativos premium.
                        </p>
                        <div className="social-links mt-4">
                            <a href="https://www.instagram.com/master.broker/?hl=es" target="_blank" rel="noopener noreferrer" className="social-icon">
                                <Instagram size={24} />
                            </a>
                            <a href="https://www.facebook.com/masterbrokersa" target="_blank" rel="noopener noreferrer" className="social-icon">
                                <Facebook size={24} />
                            </a>
                            <a href="https://www.linkedin.com/company/masterbroker-seguros/" target="_blank" rel="noopener noreferrer" className="social-icon">
                                <Linkedin size={24} />
                            </a>
                        </div>
                    </div>

                    <div className="footer-info">
                        <h4 className="footer-heading">Información Legal</h4>
                        <ul className="info-list">
                            <li>
                                <Landmark size={20} className="text-electric mr-2" />
                                <span>N° SSN: <strong className="text-white">1215</strong></span>
                            </li>
                            <li>
                                <HelpCircle size={20} className="text-electric mr-2" />
                                <span>Atención al asegurado: <strong className="text-white">0800-666-8400</strong></span>
                            </li>
                            <li>
                                <ShieldCheck size={20} className="text-electric mr-2" />
                                <span>Organismo de control: <a href="http://www.argentina.gob.ar/ssn" target="_blank" rel="noopener noreferrer" className="hover-link">www.argentina.gob.ar/ssn</a></span>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-seal">
                        <a href="http://www.argentina.gob.ar/ssn" target="_blank" rel="noopener noreferrer">
                            <img
                                src="https://masterbroker.com.ar/wp-content/uploads/2023/08/Recurso-2@3x.png"
                                alt="SSN Superintendencia de Seguros de la Nación"
                                className="ssn-logo hover-glow"
                            />
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Franco Morelli. Todos los derechos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
