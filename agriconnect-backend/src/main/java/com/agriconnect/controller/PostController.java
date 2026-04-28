package com.agriconnect.controller;

import com.agriconnect.dto.PostDto;
import com.agriconnect.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    @Autowired
    private PostService postService;

    @Autowired
    private com.agriconnect.service.AnswerService answerService;

    @PostMapping
    @PreAuthorize("hasRole('FARMER')")
    public ResponseEntity<PostDto> createPost(@RequestBody PostDto postDto) {
        return ResponseEntity.ok(postService.createPost(postDto));
    }

    @GetMapping
    public ResponseEntity<Page<PostDto>> getAllPosts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        return ResponseEntity.ok(postService.getAllPosts(pageable));
    }

    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<Page<PostDto>> getPostsByFarmer(
            @PathVariable Long farmerId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(postService.getPostsByFarmerId(farmerId, pageable));
    }

    @GetMapping("/{id}/answers")
    public ResponseEntity<java.util.List<com.agriconnect.dto.AnswerDto>> getAnswersForPost(@PathVariable Long id) {
        return ResponseEntity.ok(answerService.getAnswersByPostId(id));
    }
}
