import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';

export const PriorityResult = () => {
    const location = useLocation();
    const priority = location.state?.priority;

    if (!priority) {
        return <Navigate to="/report" replace />;
    }

    let color = 'var(--priority-low)';
    if (priority === 'HIGH') color = 'var(--priority-high)';
    if (priority === 'MEDIUM') color = 'var(--priority-medium)';

    return (
        <div className="container" style={{ padding: '5rem 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
            <div className="card" style={{ maxWidth: '500px', width: '100%' }}>
                <h1 className="mb-4">Priority Result</h1>

                <div style={{
                    backgroundColor: color,
                    color: 'white',
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    marginBottom: '1.5rem'
                }}>
                    {priority} PRIORITY
                </div>

                <p className="text-muted mb-8">
                    Your report has been analyzed and categorized. We are now coordinating with local NGOs for a rapid response.
                </p>

                <Link to="/dashboard" className="btn btn-primary" style={{ width: '100%' }}>View Dashboard</Link>
            </div>
        </div>
    );
};
