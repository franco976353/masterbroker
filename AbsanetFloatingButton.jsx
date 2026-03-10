import React from 'react';
import './AbsanetFloatingButton.css';

export default function AbsanetFloatingButton() {
    return (
        <a
            href="https://www.absanet.net/"
            target="_blank"
            rel="noopener noreferrer"
            className="absanet-flt-btn"
        >
            <div className="pulse-ring"></div>
            <img src="https://www.absanet.net/Content/images/logo-absanet.png" alt="ABSACNET" className="absanet-logo" />
        </a>
    );
}
