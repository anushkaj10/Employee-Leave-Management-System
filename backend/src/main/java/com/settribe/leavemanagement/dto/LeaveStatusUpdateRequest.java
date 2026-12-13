package com.settribe.leavemanagement.dto;

import com.settribe.leavemanagement.entity.LeaveStatus;

import jakarta.validation.constraints.NotNull;

public class LeaveStatusUpdateRequest {

    @NotNull(message = "Leave status is required")
    private LeaveStatus status;

    public LeaveStatus getStatus() {
        return status;
    }

    public void setStatus(LeaveStatus status) {
        this.status = status;
    }
}