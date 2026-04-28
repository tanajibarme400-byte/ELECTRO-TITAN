import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Issue, mockIssues } from '../data/mockIssues';

interface AppContextType {
    issues: Issue[];
    addIssue: (issue: Omit<Issue, 'id' | 'status' | 'dateReported'>) => Issue;
    assignVolunteer: (issueId: string) => void;
    markComplete: (issueId: string) => void;
    getDashboardStats: () => { total: number; highPriority: number; completed: number };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [issues, setIssues] = useState<Issue[]>(mockIssues);

    const addIssue = (issueData: Omit<Issue, 'id' | 'status' | 'dateReported'>) => {
        const newIssue: Issue = {
            ...issueData,
            id: Math.random().toString(36).substring(7),
            status: 'Pending',
            dateReported: new Date().toISOString(),
        };
        setIssues((prev) => [newIssue, ...prev]);
        return newIssue;
    };

    const assignVolunteer = (issueId: string) => {
        setIssues((prev) =>
            prev.map((issue) =>
                issue.id === issueId ? { ...issue, status: 'Assigned' } : issue
            )
        );
    };

    const markComplete = (issueId: string) => {
        setIssues((prev) =>
            prev.map((issue) =>
                issue.id === issueId ? { ...issue, status: 'Completed' } : issue
            )
        );
    };

    const getDashboardStats = () => {
        return {
            total: issues.length,
            highPriority: issues.filter((i) => i.priority === 'HIGH' && i.status !== 'Completed').length,
            completed: issues.filter((i) => i.status === 'Completed').length,
        };
    };

    return (
        <AppContext.Provider value={{ issues, addIssue, assignVolunteer, markComplete, getDashboardStats }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
