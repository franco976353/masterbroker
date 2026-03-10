import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const navLinks = [
    { text: 'Quiénes somos', href: '#quienes-somos' },
    { text: 'Qué hacemos', href: '#que-hacemos' },
    { text: 'Socios', href: '#socios' },
    { text: 'Qué ofrecemos', href: '#que-ofrecemos' },
    { text: 'Negocios', href: '#negocios' },
    { text: 'Seguros', href: '#seguros' },
    { text: 'Ubicación', href: '#ubicacion' },
    { text: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (e, href) => {
        e.preventDefault();
        setMobileMenuOpen(false);
        const element = document.querySelector(href);
        if (element) {
            const topPos = element.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top: topPos, behavior: 'smooth' });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className={`navbar ${scrolled ? 'nav-scrolled glass-panel' : ''}`}
        >
            <div className="nav-container">
                <a href="#" className="nav-logo" onClick={(e) => scrollToSection(e, '#hero')}>
                    <span className="logo-text text-gradient">Master Broker S.A.</span>
                </a>

                {/* Desktop Menu */}
                <div className="nav-desktop">
                    {navLinks.map((link, idx) => (
                        <a
                            key={idx}
                            href={link.href}
                            className="nav-link hover-glow"
                            onClick={(e) => scrollToSection(e, link.href)}
                        >
                            {link.text}
                        </a>
                    ))}
                </div>

                {/* Mobile menu toggle */}
                <div className="nav-mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                    {mobileMenuOpen ? <X color="var(--accent-metallic)" /> : <Menu color="var(--accent-metallic)" />}
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, scaleY: 0 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0 }}
                    className="nav-mobile-menu glass-panel"
                >
                    {navLinks.map((link, idx) => (
                        <a
                            key={idx}
                            href={link.href}
                            className="nav-mobile-link"
                            onClick={(e) => scrollToSection(e, link.href)}
                        >
                            {link.text}
                        </a>
                    ))}
                </motion.div>
            )}
        </motion.nav>
    );
}
