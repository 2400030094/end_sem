package com.agriconnect.dto;

public class AnswerDto {
    private Long id;
    private String content;
    private Long postId;
    private Long expertId;
    private String expertName;
    private java.time.LocalDateTime answeredAt;

    public AnswerDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public Long getPostId() { return postId; }
    public void setPostId(Long postId) { this.postId = postId; }

    public Long getExpertId() { return expertId; }
    public void setExpertId(Long expertId) { this.expertId = expertId; }

    public String getExpertName() { return expertName; }
    public void setExpertName(String expertName) { this.expertName = expertName; }

    public java.time.LocalDateTime getAnsweredAt() { return answeredAt; }
    public void setAnsweredAt(java.time.LocalDateTime answeredAt) { this.answeredAt = answeredAt; }
}
