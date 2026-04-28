export type PriorityLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export function calculatePriority(severity: string, peopleAffected: number): PriorityLevel {
    const isHighSeverity = severity.toLowerCase() === 'high';
    const isMediumSeverity = severity.toLowerCase() === 'medium';

    if (isHighSeverity && peopleAffected > 50) return 'HIGH';
    if (isHighSeverity && peopleAffected <= 50) return 'MEDIUM';
    if (isMediumSeverity && peopleAffected > 100) return 'HIGH';
    if (isMediumSeverity && peopleAffected > 20) return 'MEDIUM';
    if (isMediumSeverity) return 'LOW';

    if (peopleAffected > 500) return 'HIGH';
    if (peopleAffected > 100) return 'MEDIUM';

    return 'LOW';
}
