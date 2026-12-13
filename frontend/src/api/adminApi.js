import api from './axiosConfig';

// 1. Get all leave requests with optional filters
export const getAllLeaves = (status, leaveType) => {
    return api.get('/admin/leaves', {
        params: {
            status: status || undefined,
            leaveType: leaveType || undefined
        }
    });
};

// 2. Approve or reject a leave request
export const updateLeaveStatus = (id, status) => {
    return api.put(`/admin/leaves/${id}/status`, {
        status: status
    });
};