package com.agriconnect.controller;

import com.agriconnect.dto.SchemeDto;
import com.agriconnect.service.SchemeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/schemes")
public class SchemeController {

    @Autowired
    private SchemeService schemeService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<SchemeDto> createScheme(@RequestBody SchemeDto schemeDto) {
        return ResponseEntity.ok(schemeService.createScheme(schemeDto));
    }

    @GetMapping
    public ResponseEntity<List<SchemeDto>> getAllSchemes() {
        return ResponseEntity.ok(schemeService.getAllSchemes());
    }
}
