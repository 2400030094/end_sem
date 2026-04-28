package com.agriconnect.controller;

import com.agriconnect.dto.AnswerDto;
import com.agriconnect.service.AnswerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/answers")
public class AnswerController {

    @Autowired
    private AnswerService answerService;

    @PostMapping
    @PreAuthorize("hasRole('EXPERT')")
    public ResponseEntity<AnswerDto> createAnswer(@RequestBody AnswerDto answerDto) {
        return ResponseEntity.ok(answerService.createAnswer(answerDto));
    }
}
