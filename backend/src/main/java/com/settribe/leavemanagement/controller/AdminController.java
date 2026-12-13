package com.settribe.leavemanagement.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.settribe.leavemanagement.dto.LeaveResponse;
import com.settribe.leavemanagement.dto.LeaveStatusUpdateRequest;
import com.settribe.leavemanagement.entity.LeaveStatus;
import com.settribe.leavemanagement.entity.LeaveType;
import com.settribe.leavemanagement.service.LeaveService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final LeaveService leaveService;

    public AdminController(LeaveService leaveService) {

        this.leaveService = leaveService;
    }

    // 1. View all leave requests with optional filters
    @GetMapping("/leaves")
    public ResponseEntity<List<LeaveResponse>> getAllLeaves(
            @RequestParam(required = false) LeaveStatus status,
            @RequestParam(required = false) LeaveType leaveType) {

        List<LeaveResponse> leaves =
                leaveService.getAllLeaves(status, leaveType);

        return ResponseEntity.ok(leaves);
    }

    // 2. Approve or reject a leave request
    @PutMapping("/leaves/{id}/status")
    public ResponseEntity<LeaveResponse> updateLeaveStatus(
            @PathVariable Long id,
            @Valid @RequestBody LeaveStatusUpdateRequest request) {

        LeaveResponse response =
                leaveService.updateLeaveStatus(
                        id, request.getStatus());

        return ResponseEntity.ok(response);
    }
}