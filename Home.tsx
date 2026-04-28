import React from 'react';
import { Link } from 'react-router-dom';

export const Home = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="hero">
                <div className="container grid grid-cols-2 md-grid-cols-1 items-center gap-8">
                    <div style={{ textAlign: 'left' }}>
                        <h1 className="hero-title">HelpNetra – Right Help. Right Place. Right Time.</h1>
                        <p className="hero-subtitle" style={{ marginLeft: 0 }}>Connecting citizens, NGOs, government, and volunteers for faster community impact.</p>
                        <div className="flex gap-4">
                            <Link to="/report" className="btn btn-primary">Report Issue</Link>
                            <Link to="/dashboard" className="btn btn-outline">View Dashboard</Link>
                        </div>
                    </div>
                    <div>
                        <div style={{ background: 'var(--border-color)', height: '300px', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <p className="text-muted">[Teamwork Image]</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Problem Section */}
            <section className="py-12" style={{ padding: '4rem 0', backgroundColor: 'var(--bg-card)' }}>
                <div className="container grid grid-cols-2 md-grid-cols-1 items-center gap-8">
                    <div>
                        <h2 className="mb-4">The Inefficiency of Scattered Data</h2>
                        <p className="text-muted">Today, community issues are reported in silos. Citizens struggle to find help, NGOs face overwhelming workloads, and government agencies lack real-time data for effective intervention. We bridge this gap with a unified, data-driven platform designed for speed and impact.</p>
                    </div>
                    <div className="card">
                        <h3 className="mb-4 text-center">Current State</h3>
                        <div style={{ background: 'var(--bg-main)', height: '200px', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <p className="text-muted">[Abstract Network Graph]</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Solution Section */}
            <section className="py-12" style={{ padding: '4rem 0' }}>
                <div className="container grid grid-cols-2 md-grid-cols-1 items-center gap-8">
                    <div>
                        <div style={{ background: 'var(--border-color)', height: '300px', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <p className="text-muted">[People Collaborating Image]</p>
                        </div>
                    </div>
                    <div>
                        <h2 className="mb-4">The HelpNetra Solution</h2>
                        <p className="text-muted">We bridge the gap between community needs and expert resources through a unified, data-driven platform. By integrating smart prioritization and real-time tracking, HelpNetra ensures every issue is resolved with precision and speed.</p>
                    </div>
                </div>
            </section>

            {/* Workflow Section */}
            <section className="py-12" style={{ padding: '4rem 0', backgroundColor: 'var(--bg-card)' }}>
                <div className="container">
                    <h2 className="text-center mb-8">The 5-Step Impact Workflow</h2>
                    <div className="grid grid-cols-1 gap-4" style={{ maxWidth: '600px', margin: '0 auto' }}>
                        {['Report – Citizens submit issues', 'Analyze – System validates and analyzes data', 'Prioritize – Issues ranked by severity/location', 'Assign – NGOs/government assign volunteers', 'Complete – Tasks completed and impact tracked'].map((step, idx) => (
                            <div key={idx} className="card flex items-center gap-4">
                                <div style={{ background: 'var(--primary)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{idx + 1}</div>
                                <p style={{ fontWeight: 500 }}>{step}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features & Stats Section */}
            <section className="py-12" style={{ padding: '4rem 0' }}>
                <div className="container grid grid-cols-2 md-grid-cols-1 gap-8">
                    <div>
                        <h2 className="mb-4">Features</h2>
                        <ul style={{ listStyle: 'none' }}>
                            {['Smart Prioritization', 'Volunteer Matching', 'Real-time Tracking', 'Multi-user Coordination'].map((feature, idx) => (
                                <li key={idx} className="flex items-center gap-2 mb-2">
                                    <span style={{ color: 'var(--primary)' }}>✓</span> {feature}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h2 className="mb-4">Our Impact</h2>
                        <div className="grid grid-cols-1 gap-4">
                            <div className="card text-center"><h3 style={{ fontSize: '2rem', color: 'var(--primary)' }}>120+</h3><p className="text-muted">Issues Resolved</p></div>
                            <div className="card text-center"><h3 style={{ fontSize: '2rem', color: 'var(--primary)' }}>50+</h3><p className="text-muted">Volunteers Active</p></div>
                            <div className="card text-center"><h3 style={{ fontSize: '2rem', color: 'var(--primary)' }}>10+</h3><p className="text-muted">Regions Covered</p></div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};
