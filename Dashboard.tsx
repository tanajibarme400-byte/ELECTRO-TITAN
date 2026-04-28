import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { PriorityMap } from '../components/PriorityMap';
import { Badge } from '../components/Badge';

export const Dashboard = () => {
    const { issues, getDashboardStats, assignVolunteer } = useAppContext();
    const navigate = useNavigate();
    const stats = getDashboardStats();

    const pendingIssues = issues.filter(issue => issue.status === 'Pending');

    const handleAssign = (id: string) => {
        assignVolunteer(id);
        navigate('/volunteer');
    };

    return (
        <div className="container py-12" style={{ padding: '3rem 1.5rem' }}>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1>Issue Management Dashboard</h1>
                    <p className="text-muted">Track, prioritize, and resolve community issues with precision.</p>
                </div>
            </div>

            <div className="grid grid-cols-2 md-grid-cols-1 gap-4 mb-8">
                <div className="card text-center">
                    <h2 style={{ fontSize: '2rem', color: 'var(--primary)' }}>{stats.total}+</h2>
                    <p className="text-muted">Total Issues Reported</p>
                </div>
                <div className="card text-center" style={{ borderColor: 'var(--priority-high)' }}>
                    <h2 style={{ fontSize: '2rem', color: 'var(--priority-high)' }}>{stats.highPriority}</h2>
                    <p className="text-muted">High Priority Alerts</p>
                </div>
            </div>

            <PriorityMap />

            <h2 className="mb-4">Pending Issues</h2>
            <div className="grid grid-cols-1 gap-4">
                {pendingIssues.map(issue => (
                    <div key={issue.id} className="card flex items-center justify-between md-flex-col gap-4">
                        <div>
                            <h3 style={{ marginBottom: '0.5rem' }}>{issue.title}</h3>
                            <p className="text-muted text-sm mb-2">📍 {issue.location} | Category: {issue.category}</p>
                            <Badge priority={issue.priority} />
                        </div>
                        <button className="btn btn-primary" onClick={() => handleAssign(issue.id)}>Assign Volunteer</button>
                    </div>
                ))}
                {pendingIssues.length === 0 && (
                    <div className="card text-center text-muted">No pending issues at the moment.</div>
                )}
            </div>
        </div>
    );
};
