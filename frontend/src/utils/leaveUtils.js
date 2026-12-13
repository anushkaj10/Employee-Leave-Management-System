// Shared leave enums and formatting helpers matching backend DTOs

export const LEAVE_TYPES = ['SICK', 'CASUAL', 'ANNUAL'];

export const LEAVE_STATUSES = ['PENDING', 'APPROVED', 'REJECTED'];

// Convert enum value like SICK to readable label
export const formatLeaveType = (leaveType) => {
    const labels = {
        SICK: 'Sick Leave',
        CASUAL: 'Casual Leave',
        ANNUAL: 'Annual Leave'
    };

    return labels[leaveType] || leaveType || '-';
};

// Format YYYY-MM-DD date string safely without timezone shift
export const formatDate = (dateString) => {
    if (!dateString) {
        return '-';
    }

    const parsed = new Date(`${dateString}T00:00:00`);

    if (Number.isNaN(parsed.getTime())) {
        return dateString;
    }

    return parsed.toLocaleDateString('en-US', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
};

// Calculate inclusive number of leave days between startDate and endDate
export const getLeaveDays = (startDate, endDate) => {
    if (!startDate || !endDate) {
        return '-';
    }

    const start = new Date(`${startDate}T00:00:00`);
    const end = new Date(`${endDate}T00:00:00`);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
        return '-';
    }

    const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;

    return diffDays > 0 ? diffDays : 1;
};
