package com.settribe.leavemanagement.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.security.web.csrf.CookieCsrfTokenRepository;

import org.springframework.web.bind.annotation.*;

import com.settribe.leavemanagement.dto.AuthResponse;
import com.settribe.leavemanagement.dto.RegisterRequest;
import com.settribe.leavemanagement.dto.LoginRequest;
import com.settribe.leavemanagement.service.AuthService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final SecurityContextRepository securityContextRepository;
    private final CookieCsrfTokenRepository csrfTokenRepository;

    public AuthController(
            AuthService authService,
            SecurityContextRepository securityContextRepository,
            CookieCsrfTokenRepository csrfTokenRepository) {

        this.authService = authService;
        this.securityContextRepository = securityContextRepository;
        this.csrfTokenRepository = csrfTokenRepository;
    }

    // Register employee
    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        AuthResponse response = authService.register(request);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(response);
    }

    // Login employee or admin
    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest request,
            HttpServletRequest httpRequest,
            HttpServletResponse httpResponse) {

        Authentication authentication =
                authService.login(request);

        // Protect against session fixation
        httpRequest.getSession(true);
        httpRequest.changeSessionId();

        // Clear old CSRF token after successful login
        csrfTokenRepository.saveToken(
                null, httpRequest, httpResponse);

        // Create security context
        SecurityContext context =
                SecurityContextHolder.createEmptyContext();

        context.setAuthentication(authentication);

        SecurityContextHolder.setContext(context);

        // Save authentication in HTTP session
        securityContextRepository.saveContext(
                context, httpRequest, httpResponse);

        AuthResponse response =
                authService.getUserDetails(authentication.getName());

        return ResponseEntity.ok(response);
    }

    // Get currently logged-in user
    @GetMapping("/me")
    public ResponseEntity<AuthResponse> getCurrentUser(
            Authentication authentication) {

        if (authentication == null ||
                !authentication.isAuthenticated()) {

            return ResponseEntity.status(
                    HttpStatus.UNAUTHORIZED).build();
        }

        return ResponseEntity.ok(
                authService.getUserDetails(
                        authentication.getName()));
    }

    // Get CSRF token
    @GetMapping("/csrf")
    public CsrfToken getCsrfToken(CsrfToken csrfToken) {

        return csrfToken;
    }
}