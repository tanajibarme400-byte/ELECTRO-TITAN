import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Badge } from '../components/Badge';

export const TaskStatus = () => {
    const { issues } = useAppContext();

    return (
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
            <h1 className="mb-8 text-center">Our Impact Journey</h1>

            <div className="grid grid-cols-3 md-grid-cols-1 gap-4 mb-12">
                <div className="card text-center" style={{ borderTop: '4px solid var(--priority-medium)' }}>
                    <h2 className="mb-2">1. Pending</h2>
                    <p className="text-muted text-sm">Issue reported and analyzed</p>
                </div>
                <div className="card text-center" style={{ borderTop: '4px solid var(--primary)' }}>
                    <h2 className="mb-2">2. Assigned</h2>
                    <p className="text-muted text-sm">Assigned to NGO/government</p>
                </div>
                <div className="card text-center" style={{ borderTop: '4px solid var(--priority-low)' }}>
                    <h2 className="mb-2">3. Completed</h2>
                    <p className="text-muted text-sm">Task completed and impact tracked</p>
                </div>
            </div>

            <h2 className="mb-4">All Tasks</h2>
            <div className="grid grid-cols-1 gap-4">
                {issues.map(issue => (
                    <div key={issue.id} className="card flex items-center justify-between md-flex-col gap-4">
                        <div>
                            <h3 style={{ marginBottom: '0.5rem' }}>{issue.title}</h3>
                            <p className="text-muted text-sm mb-2">📍 {issue.location} | Date: {new Date(issue.dateReported).toLocaleDateString()}</p>
                            <Badge priority={issue.priority} />
                        </div>
                        <div>
                            <span style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '9999px',
                                fontSize: '0.875rem',
                                fontWeight: 'bold',
                                backgroundColor: issue.status === 'Completed' ? '#dcfce7' : issue.status === 'Assigned' ? '#dbeafe' : '#fef3c7',
                                color: issue.status === 'Completed' ? '#166534' : issue.status === 'Assigned' ? '#1e40af' : '#92400e'
                            }}>
                                {issue.status}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
