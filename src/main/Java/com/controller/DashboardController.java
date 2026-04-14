package com.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class DashboardController {

    @GetMapping("/user/profile")
    public ResponseEntity<?> getUserProfile() {
        Map<String, Object> data = new HashMap<>();
        data.put("id", 101);
        data.put("username", "user");
        data.put("email", "user@example.com");
        data.put("bio", "This is a secure user profile from Spring Boot.");
        return ResponseEntity.ok(data);
    }

    @GetMapping("/admin/dashboard")
    public ResponseEntity<?> getAdminDashboard() {
        Map<String, Object> data = new HashMap<>();
        data.put("status", "System Online");
        data.put("activeUsers", 1250);
        data.put("serverLoad", "12%");
        data.put("lastBackup", "2026-04-14 09:00:00");
        data.put("securityLevel", "MAXIMUM");
        return ResponseEntity.ok(data);
    }
}
