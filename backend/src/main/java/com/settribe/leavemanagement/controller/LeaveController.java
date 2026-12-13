package com.settribe.leavemanagement.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import com.settribe.leavemanagement.dto.LeaveApplyRequest;
import com.settribe.leavemanagement.dto.LeaveResponse;
import com.settribe.leavemanagement.entity.LeaveStatus;
import com.settribe.leavemanagement.entity.LeaveType;
import com.settribe.leavemanagement.service.LeaveService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/leaves")
public class LeaveController {

    private final LeaveService leaveService;

    public LeaveController(LeaveService leaveService) {

        this.leaveService = leaveService;
    }

    // 1. Apply for leave
    @PostMapping
    public ResponseEntity<LeaveResponse> applyLeave(
            @Valid @RequestBody LeaveApplyRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        LeaveResponse response =
                leaveService.applyLeave(email, request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    // 2. View personal leaves with optional filters
    @GetMapping
    public ResponseEntity<List<LeaveResponse>> getMyLeaves(
            @RequestParam(required = false) LeaveStatus status,
            @RequestParam(required = false) LeaveType leaveType,
            Authentication authentication) {

        String email = authentication.getName();

        List<LeaveResponse> leaves =
                leaveService.getMyLeaves(
                        email, status, leaveType);

        return ResponseEntity.ok(leaves);
    }

    // 3. Update a pending leave
    @PutMapping("/{id}")
    public ResponseEntity<LeaveResponse> updateLeave(
            @PathVariable Long id,
            @Valid @RequestBody LeaveApplyRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        LeaveResponse response =
                leaveService.updateLeave(id, email, request);

        return ResponseEntity.ok(response);
    }

    // 4. Cancel a pending leave
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> cancelLeave(
            @PathVariable Long id,
            Authentication authentication) {

        String email = authentication.getName();

        leaveService.cancelLeave(id, email);

        return ResponseEntity.noContent().build();
    }
}