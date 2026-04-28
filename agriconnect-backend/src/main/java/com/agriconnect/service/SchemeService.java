package com.agriconnect.service;

import com.agriconnect.dto.SchemeDto;
import com.agriconnect.entity.Scheme;
import com.agriconnect.repository.SchemeRepository;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SchemeService {

    @Autowired
    private SchemeRepository schemeRepository;

    @Autowired
    private ModelMapper modelMapper;

    public SchemeDto createScheme(SchemeDto schemeDto) {
        Scheme scheme = modelMapper.map(schemeDto, Scheme.class);
        scheme = schemeRepository.save(scheme);
        return modelMapper.map(scheme, SchemeDto.class);
    }

    public List<SchemeDto> getAllSchemes() {
        return schemeRepository.findAll().stream()
                .map(scheme -> modelMapper.map(scheme, SchemeDto.class))
                .collect(Collectors.toList());
    }
}
