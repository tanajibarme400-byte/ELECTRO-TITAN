import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Badge } from '../components/Badge';

export const Volunteer = () => {
    const { issues, markComplete } = useAppContext();
    const navigate = useNavigate();

    const assignedTasks = issues.filter(issue => issue.status === 'Assigned');

    const handleComplete = (id: string) => {
        markComplete(id);
        navigate('/success');
    };

    return (
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
            <h1 className="mb-8">Volunteer Portal</h1>

            <div className="card mb-8">
                <h2 className="mb-4">Profile</h2>
                <div className="grid grid-cols-2 md-grid-cols-1 gap-4">
                    <div>
                        <p><strong>Name:</strong> Alexander Chen</p>
                        <p><strong>Role:</strong> Lead Community Coordinator</p>
                        <p><strong>Availability:</strong> Available for immediate dispatch (Sector 1-5)</p>
                    </div>
                    <div>
                        <p><strong>Skills:</strong></p>
                        <div className="flex gap-2" style={{ flexWrap: 'wrap', marginTop: '0.5rem' }}>
                            {['Healthcare Logistics', 'Emergency Response', 'NGO Coordination', 'Field Operations'].map(skill => (
                                <span key={skill} style={{ backgroundColor: 'var(--bg-main)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.875rem', border: '1px solid var(--border-color)' }}>{skill}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <h2 className="mb-4">Assigned Tasks</h2>
            <div className="grid grid-cols-1 gap-4">
                {assignedTasks.map(task => (
                    <div key={task.id} className="card flex items-center justify-between md-flex-col gap-4">
                        <div>
                            <h3 style={{ marginBottom: '0.5rem' }}>{task.title}</h3>
                            <p className="text-muted text-sm mb-2">📍 {task.location} | People Affected: {task.peopleAffected}</p>
                            <Badge priority={task.priority} />
                        </div>
                        <div className="flex gap-2">
                            <button className="btn btn-primary" onClick={() => handleComplete(task.id)}>Mark Complete</button>
                        </div>
                    </div>
                ))}
                {assignedTasks.length === 0 && (
                    <div className="card text-center text-muted">You have no assigned tasks.</div>
                )}
            </div>
        </div>
    );
};
