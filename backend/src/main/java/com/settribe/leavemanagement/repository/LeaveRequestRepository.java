package com.settribe.leavemanagement.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.settribe.leavemanagement.entity.LeaveRequest;
import com.settribe.leavemanagement.entity.LeaveStatus;
import com.settribe.leavemanagement.entity.LeaveType;

@Repository
public interface LeaveRequestRepository
        extends JpaRepository<LeaveRequest, Long> {

    List<LeaveRequest> findByUser_Id(Long userId); 	//view own leaves

    List<LeaveRequest> findByUser_IdAndStatus(
            Long userId, LeaveStatus status);

    List<LeaveRequest> findByUser_IdAndLeaveType(
            Long userId, LeaveType leaveType);

    List<LeaveRequest> findByUser_IdAndStatusAndLeaveType(
            Long userId, LeaveStatus status, LeaveType leaveType);
    
}