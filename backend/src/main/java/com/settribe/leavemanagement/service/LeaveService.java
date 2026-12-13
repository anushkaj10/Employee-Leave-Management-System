package com.settribe.leavemanagement.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

import com.settribe.leavemanagement.dto.LeaveApplyRequest;
import com.settribe.leavemanagement.dto.LeaveResponse;
import com.settribe.leavemanagement.entity.LeaveRequest;
import com.settribe.leavemanagement.entity.LeaveStatus;
import com.settribe.leavemanagement.entity.LeaveType;
import com.settribe.leavemanagement.entity.User;
import com.settribe.leavemanagement.repository.LeaveRequestRepository;
import com.settribe.leavemanagement.repository.UserRepository;

@Service
@Transactional
public class LeaveService {

    private final LeaveRequestRepository leaveRequestRepository;
    private final UserRepository userRepository;

    public LeaveService(
            LeaveRequestRepository leaveRequestRepository,
            UserRepository userRepository) {

        this.leaveRequestRepository = leaveRequestRepository;
        this.userRepository = userRepository;
    }

    // 1. Apply for leave
    public LeaveResponse applyLeave(
            String email, LeaveApplyRequest request) {

        User user = getUserByEmail(email);

        validateLeaveRequest(request);

        LeaveRequest leave = new LeaveRequest();

        leave.setUser(user);
        leave.setLeaveType(request.getLeaveType());
        leave.setFromDate(request.getStartDate());
        leave.setToDate(request.getEndDate());
        leave.setReason(request.getReason());
        leave.setStatus(LeaveStatus.PENDING);

        LeaveRequest savedLeave =
                leaveRequestRepository.save(leave);

        return mapToResponse(savedLeave);
    }

    // 2. View personal leaves with optional filters
    @Transactional(readOnly = true)
    public List<LeaveResponse> getMyLeaves(
            String email,
            LeaveStatus status,
            LeaveType leaveType) {

        User user = getUserByEmail(email);

        List<LeaveRequest> leaves;

        if (status != null && leaveType != null) {

            leaves = leaveRequestRepository
                    .findByUser_IdAndStatusAndLeaveType(
                            user.getId(), status, leaveType);

        } else if (status != null) {

            leaves = leaveRequestRepository
                    .findByUser_IdAndStatus(
                            user.getId(), status);

        } else if (leaveType != null) {

            leaves = leaveRequestRepository
                    .findByUser_IdAndLeaveType(
                            user.getId(), leaveType);

        } else {

            leaves = leaveRequestRepository
                    .findByUser_Id(user.getId());
        }

        return leaves.stream()
                .map(this::mapToResponse)
                .toList();
    }

    // 3. Update a pending leave
    public LeaveResponse updateLeave(
            Long id,
            String email,
            LeaveApplyRequest request) {

        LeaveRequest leave = getLeaveById(id);

        verifyOwnership(leave, email);
        verifyPendingStatus(leave);
        validateLeaveRequest(request);

        leave.setLeaveType(request.getLeaveType());
        leave.setFromDate(request.getStartDate());
        leave.setToDate(request.getEndDate());
        leave.setReason(request.getReason());

        LeaveRequest updatedLeave =
                leaveRequestRepository.save(leave);

        return mapToResponse(updatedLeave);
    }

    // 4. Cancel a pending leave
    public void cancelLeave(Long id, String email) {

        LeaveRequest leave = getLeaveById(id);

        verifyOwnership(leave, email);
        verifyPendingStatus(leave);

        leaveRequestRepository.delete(leave);
    }

    // 5. Admin views all leaves with optional filters
    @Transactional(readOnly = true)
    public List<LeaveResponse> getAllLeaves(
            LeaveStatus status,
            LeaveType leaveType) {

        return leaveRequestRepository.findAll()
                .stream()
                .filter(leave -> status == null
                        || leave.getStatus() == status)
                .filter(leave -> leaveType == null
                        || leave.getLeaveType() == leaveType)
                .map(this::mapToResponse)
                .toList();
    }

    // 6. Admin approves or rejects leave
    public LeaveResponse updateLeaveStatus(
            Long id, LeaveStatus status) {

        LeaveRequest leave = getLeaveById(id);

        verifyPendingStatus(leave);

        if (status != LeaveStatus.APPROVED
                && status != LeaveStatus.REJECTED) {

            throw new IllegalArgumentException(
                    "Status must be APPROVED or REJECTED");
        }

        leave.setStatus(status);

        LeaveRequest updatedLeave =
                leaveRequestRepository.save(leave);

        return mapToResponse(updatedLeave);
    }

    // Helper method: Find user by email
    private User getUserByEmail(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "User not found"));
    }

    // Helper method: Find leave by ID
    private LeaveRequest getLeaveById(Long id) {

        return leaveRequestRepository.findById(id)
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "Leave request not found"));
    }

    // Helper method: Verify leave ownership
    private void verifyOwnership(
            LeaveRequest leave, String email) {

        if (!leave.getUser().getEmail().equals(email)) {

            throw new AccessDeniedException(
                    "You cannot access another employee's leave");
        }
    }

    // Helper method: Verify pending status
    private void verifyPendingStatus(LeaveRequest leave) {

        if (leave.getStatus() != LeaveStatus.PENDING) {

            throw new IllegalArgumentException(
                    "Only pending leave requests can be modified");
        }
    }

    // Helper method: Validate leave request
    private void validateLeaveRequest(
            LeaveApplyRequest request) {

        LocalDate startDate = request.getStartDate();
        LocalDate endDate = request.getEndDate();

        if (startDate == null || endDate == null) {

            throw new IllegalArgumentException(
                    "Start date and end date are required");
        }

        if (startDate.isBefore(LocalDate.now())) {

            throw new IllegalArgumentException(
                    "Start date cannot be in the past");
        }

        if (endDate.isBefore(startDate)) {

            throw new IllegalArgumentException(
                    "End date cannot be before start date");
        }

        if (request.getLeaveType() == null) {

            throw new IllegalArgumentException(
                    "Leave type is required");
        }

        if (request.getReason() == null
                || request.getReason().isBlank()) {

            throw new IllegalArgumentException(
                    "Leave reason is required");
        }

        if (request.getReason().length() > 500) {

            throw new IllegalArgumentException(
                    "Reason cannot exceed 500 characters");
        }
    }

    // Helper method: Convert Entity into DTO
    private LeaveResponse mapToResponse(
            LeaveRequest leave) {

        return new LeaveResponse(
                leave.getId(),
                leave.getUser().getId(),
                leave.getUser().getName(),
                leave.getUser().getEmail(),
                leave.getLeaveType(),
                leave.getFromDate(),
                leave.getToDate(),
                leave.getReason(),
                leave.getStatus()
        );
    }
}