import React from 'react';
import { Link } from 'react-router-dom';

export const SuccessScreen = () => {
    return (
        <div className="container" style={{ padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div className="card" style={{ maxWidth: '600px', width: '100%', borderTop: '4px solid var(--priority-low)' }}>
                <div style={{ width: '64px', height: '64px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                </div>

                <h1 className="mb-4">Success!</h1>
                <p className="text-muted mb-8 text-lg">
                    Your task has been successfully completed. We are proud to see the positive impact.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                    <div style={{ backgroundColor: 'var(--bg-main)', padding: '1.5rem', borderRadius: '0.5rem' }}>
                        <h3 style={{ fontSize: '2rem', color: 'var(--priority-low)', marginBottom: '0.5rem' }}>125+</h3>
                        <p className="text-muted font-medium">People Helped</p>
                    </div>
                    <div style={{ backgroundColor: 'var(--bg-main)', padding: '1.5rem', borderRadius: '0.5rem' }}>
                        <h3 style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>40%</h3>
                        <p className="text-muted font-medium">Time Reduced</p>
                    </div>
                </div>

                <div className="flex gap-4 justify-center">
                    <Link to="/volunteer" className="btn btn-outline">Back to Tasks</Link>
                    <Link to="/status" className="btn btn-primary">View Overall Impact</Link>
                </div>
            </div>
        </div>
    );
};
