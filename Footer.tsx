import React from 'react';

export const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <h3 className="mb-4">HelpNetra</h3>
                <p className="footer-text">Right Help. Right Place. Right Time.</p>
                <div className="social-icons">
                    <a href="#">Facebook</a>
                    <a href="#">Instagram</a>
                    <a href="#">YouTube</a>
                    <a href="#">LinkedIn</a>
                    <a href="#">X</a>
                    <a href="#">TikTok</a>
                </div>
                <p className="text-sm footer-text" style={{ fontSize: '0.875rem' }}>© 2026 HelpNetra</p>
            </div>
        </footer>
    );
};
