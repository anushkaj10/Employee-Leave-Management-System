package com.settribe.leavemanagement.dto;

import java.time.LocalDate;

import com.settribe.leavemanagement.entity.LeaveStatus;
import com.settribe.leavemanagement.entity.LeaveType;

public class LeaveResponse {

    private Long id;
    private Long userId;
    private String employeeName;
    private String employeeEmail;
    private LeaveType leaveType;
    private LocalDate startDate;
    private LocalDate endDate;
    private String reason;
    private LeaveStatus status;

    public LeaveResponse(Long id, Long userId,
                         String employeeName,
                         String employeeEmail,
                         LeaveType leaveType,
                         LocalDate startDate,
                         LocalDate endDate,
                         String reason,
                         LeaveStatus status) {

        this.id = id;
        this.userId = userId;
        this.employeeName = employeeName;
        this.employeeEmail = employeeEmail;
        this.leaveType = leaveType;
        this.startDate = startDate;
        this.endDate = endDate;
        this.reason = reason;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public Long getUserId() {
        return userId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public String getEmployeeEmail() {
        return employeeEmail;
    }

    public LeaveType getLeaveType() {
        return leaveType;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public String getReason() {
        return reason;
    }

    public LeaveStatus getStatus() {
        return status;
    }
}