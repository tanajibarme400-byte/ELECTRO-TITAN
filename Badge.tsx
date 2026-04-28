import React from 'react';

interface BadgeProps {
    priority: 'HIGH' | 'MEDIUM' | 'LOW';
}

export const Badge: React.FC<BadgeProps> = ({ priority }) => {
    let bgColor = 'var(--priority-low)';
    if (priority === 'HIGH') bgColor = 'var(--priority-high)';
    if (priority === 'MEDIUM') bgColor = 'var(--priority-medium)';

    return (
        <span style={{
            backgroundColor: bgColor,
            color: 'white',
            padding: '0.25rem 0.5rem',
            borderRadius: '9999px',
            fontSize: '0.75rem',
            fontWeight: 'bold',
            display: 'inline-block'
        }}>
            {priority}
        </span>
    );
};
