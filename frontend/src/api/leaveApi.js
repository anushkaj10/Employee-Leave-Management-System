import api from './axiosConfig';

// 1. Apply for leave
export const applyLeave = (leaveData) => {
    return api.post('/leaves', leaveData);
};

// 2. Get personal leaves with optional filters
export const getMyLeaves = (status, leaveType) => {
    return api.get('/leaves', {
        params: {
            status: status || undefined,
            leaveType: leaveType || undefined
        }
    });
};

// 3. Update a pending leave
export const updateLeave = (id, leaveData) => {
    return api.put(`/leaves/${id}`, leaveData);
};

// 4. Cancel a pending leave
export const cancelLeave = (id) => {
    return api.delete(`/leaves/${id}`);
};