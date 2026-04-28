import { PriorityLevel } from '../utils/priorityLogic';

export type IssueStatus = 'Pending' | 'Assigned' | 'Completed';

export interface Issue {
    id: string;
    title: string;
    category: string;
    description: string;
    location: string;
    severity: string;
    peopleAffected: number;
    priority: PriorityLevel;
    status: IssueStatus;
    dateReported: string;
}

export const mockIssues: Issue[] = [
    {
        id: '1',
        title: 'Water Supply Failure',
        category: 'Water',
        description: 'Main pipeline burst causing water outage.',
        location: 'Sector 4',
        severity: 'High',
        peopleAffected: 500,
        priority: 'HIGH',
        status: 'Pending',
        dateReported: new Date().toISOString(),
    },
    {
        id: '2',
        title: 'Health Clinic Overcrowding',
        category: 'Health',
        description: 'Local clinic needs immediate volunteer doctors.',
        location: 'Downtown',
        severity: 'High',
        peopleAffected: 150,
        priority: 'HIGH',
        status: 'Assigned',
        dateReported: new Date(Date.now() - 86400000).toISOString(),
    },
    {
        id: '3',
        title: 'Sanitation Facility Maintenance',
        category: 'Sanitation',
        description: 'Public restrooms require cleaning and supplies.',
        location: 'Park Avenue',
        severity: 'Low',
        peopleAffected: 30,
        priority: 'LOW',
        status: 'Pending',
        dateReported: new Date(Date.now() - 172800000).toISOString(),
    },
    {
        id: '4',
        title: 'Education Resource Shortage',
        category: 'Education',
        description: 'School needs textbooks for new semester.',
        location: 'Westside School',
        severity: 'Medium',
        peopleAffected: 80,
        priority: 'MEDIUM',
        status: 'Completed',
        dateReported: new Date(Date.now() - 432000000).toISOString(),
    }
];
