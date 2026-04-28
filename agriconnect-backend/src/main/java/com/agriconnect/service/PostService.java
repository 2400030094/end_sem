package com.agriconnect.service;

import com.agriconnect.dto.PostDto;
import com.agriconnect.dto.AnswerDto;
import com.agriconnect.entity.Post;
import com.agriconnect.entity.User;
import com.agriconnect.repository.PostRepository;
import com.agriconnect.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
public class PostService {

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    public PostDto createPost(PostDto postDto) {
        User farmer = userRepository.findById(postDto.getFarmerId())
                .orElseThrow(() -> new RuntimeException("Farmer not found"));

        Post post = new Post();
        post.setTitle(postDto.getTitle());
        post.setDescription(postDto.getDescription());
        post.setFarmer(farmer);

        post = postRepository.save(post);
        return mapToDto(post);
    }

    public Page<PostDto> getAllPosts(Pageable pageable) {
        return postRepository.findAll(pageable).map(this::mapToDto);
    }

    public Page<PostDto> getPostsByFarmerId(Long farmerId, Pageable pageable) {
        return postRepository.findByFarmerId(farmerId, pageable).map(this::mapToDto);
    }

    public PostDto getPostById(Long id) {
        Post post = postRepository.findById(id).orElseThrow(() -> new RuntimeException("Post not found"));
        return mapToDto(post);
    }

    private PostDto mapToDto(Post post) {
        PostDto dto = modelMapper.map(post, PostDto.class);
        dto.setFarmerName(post.getFarmer().getName());
        dto.setAnswers(post.getAnswers() == null ? null : post.getAnswers().stream().map(a -> {
            AnswerDto adto = new AnswerDto();
            adto.setId(a.getId());
            adto.setContent(a.getContent());
            adto.setAnsweredAt(a.getAnsweredAt());
            adto.setExpertId(a.getExpert().getId());
            adto.setExpertName(a.getExpert().getName());
            adto.setPostId(post.getId());
            return adto;
        }).collect(Collectors.toList()));
        return dto;
    }
}
