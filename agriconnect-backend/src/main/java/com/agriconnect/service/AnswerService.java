package com.agriconnect.service;

import com.agriconnect.dto.AnswerDto;
import com.agriconnect.entity.Answer;
import com.agriconnect.entity.Post;
import com.agriconnect.entity.User;
import com.agriconnect.repository.AnswerRepository;
import com.agriconnect.repository.PostRepository;
import com.agriconnect.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AnswerService {

    @Autowired
    private AnswerRepository answerRepository;

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserRepository userRepository;

    public AnswerDto createAnswer(AnswerDto answerDto) {
        Post post = postRepository.findById(answerDto.getPostId())
                .orElseThrow(() -> new RuntimeException("Post not found"));

        User expert = userRepository.findById(answerDto.getExpertId())
                .orElseThrow(() -> new RuntimeException("Expert not found"));

        Answer answer = new Answer();
        answer.setContent(answerDto.getContent());
        answer.setPost(post);
        answer.setExpert(expert);

        answer = answerRepository.save(answer);

        AnswerDto responseDto = new AnswerDto();
        responseDto.setId(answer.getId());
        responseDto.setContent(answer.getContent());
        responseDto.setAnsweredAt(answer.getAnsweredAt());
        responseDto.setExpertId(expert.getId());
        responseDto.setExpertName(expert.getName());
        responseDto.setPostId(post.getId());

        return responseDto;
    }

    public java.util.List<AnswerDto> getAnswersByPostId(Long postId) {
        return answerRepository.findByPostId(postId).stream().map(answer -> {
            AnswerDto dto = new AnswerDto();
            dto.setId(answer.getId());
            dto.setContent(answer.getContent());
            dto.setAnsweredAt(answer.getAnsweredAt());
            dto.setExpertId(answer.getExpert().getId());
            dto.setExpertName(answer.getExpert().getName());
            dto.setPostId(answer.getPost().getId());
            return dto;
        }).collect(java.util.stream.Collectors.toList());
    }
}
