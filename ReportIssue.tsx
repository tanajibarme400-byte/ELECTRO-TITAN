import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { calculatePriority } from '../utils/priorityLogic';

export const ReportIssue = () => {
    const navigate = useNavigate();
    const { addIssue } = useAppContext();

    const [formData, setFormData] = useState({
        title: '',
        category: 'Food',
        description: '',
        location: '',
        severity: 'Low',
        peopleAffected: 0,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const value = e.target.type === 'number' ? parseInt(e.target.value) || 0 : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const priority = calculatePriority(formData.severity, formData.peopleAffected);

        // Add issue to global state
        addIssue({
            ...formData,
            priority,
        });

        // Navigate to priority result screen passing the computed priority
        navigate('/priority-result', { state: { priority } });
    };

    return (
        <div className="container" style={{ padding: '3rem 1.5rem', maxWidth: '600px' }}>
            <h1 className="mb-2">Report an Issue</h1>
            <p className="text-muted mb-8">Tell us about the problem. We will analyze your report and connect you with the right experts for faster resolution.</p>

            <form onSubmit={handleSubmit} className="card">
                <div className="form-group">
                    <label className="form-label">Issue Title</label>
                    <input type="text" name="title" required className="form-input" value={formData.title} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label className="form-label">Category</label>
                    <select name="category" className="form-select" value={formData.category} onChange={handleChange}>
                        <option>Food</option>
                        <option>Health</option>
                        <option>Water</option>
                        <option>Sanitation</option>
                        <option>Education</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea name="description" required rows={4} className="form-textarea" value={formData.description} onChange={handleChange}></textarea>
                </div>

                <div className="form-group">
                    <label className="form-label">Location</label>
                    <input type="text" name="location" required className="form-input" value={formData.location} onChange={handleChange} />
                </div>

                <div className="form-group">
                    <label className="form-label">Severity</label>
                    <select name="severity" className="form-select" value={formData.severity} onChange={handleChange}>
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                    </select>
                </div>

                <div className="form-group">
                    <label className="form-label">People Affected</label>
                    <input type="number" name="peopleAffected" min="0" required className="form-input" value={formData.peopleAffected} onChange={handleChange} />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Submit Report</button>
            </form>
        </div>
    );
};
