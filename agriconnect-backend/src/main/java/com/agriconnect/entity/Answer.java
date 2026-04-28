package com.agriconnect.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "answers")
public class Answer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    @ManyToOne
    @JoinColumn(name = "post_id")
    @com.fasterxml.jackson.annotation.JsonBackReference
    private Post post;

    @ManyToOne
    @JoinColumn(name = "expert_id")
    private User expert;

    private java.time.LocalDateTime answeredAt = java.time.LocalDateTime.now();

    public Answer() {}

    public Answer(String content, Post post, User expert) {
        this.content = content;
        this.post = post;
        this.expert = expert;
        this.answeredAt = java.time.LocalDateTime.now();
    }

    public java.time.LocalDateTime getAnsweredAt() {
        return answeredAt;
    }

    public void setAnsweredAt(java.time.LocalDateTime answeredAt) {
        this.answeredAt = answeredAt;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public Post getPost() {
        return post;
    }

    public void setPost(Post post) {
        this.post = post;
    }

    public User getExpert() {
        return expert;
    }

    public void setExpert(User expert) {
        this.expert = expert;
    }
}
