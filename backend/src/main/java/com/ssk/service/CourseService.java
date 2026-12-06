package com.ssk.service;

import com.ssk.dto.CourseResponse;
import com.ssk.model.Course;
import com.ssk.model.CourseType;
import com.ssk.repository.CourseRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Course Service
 * Principal Engineer Standard: Service layer for business logic
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class CourseService {
    
    private final CourseRepository courseRepository;
    
    /**
     * Get all active courses
     */
    public List<CourseResponse> getAllCourses() {
        log.info("Fetching all active courses");
        return courseRepository.findByActive(true).stream()
                .map(this::mapToCourseResponse)
                .collect(Collectors.toList());
    }
    
    /**
     * Get course by ID
     */
    public CourseResponse getCourseById(Long id) {
        log.info("Fetching course by ID: {}", id);
        Course course = courseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Course not found"));
        
        return mapToCourseResponse(course);
    }
    
    /**
     * Get courses by type (MUSIC or DANCE)
     */
    public List<CourseResponse> getCoursesByType(String type) {
        log.info("Fetching courses by type: {}", type);
        CourseType courseType = CourseType.valueOf(type.toUpperCase());
        
        return courseRepository.findByTypeAndActive(courseType, true).stream()
                .map(this::mapToCourseResponse)
                .collect(Collectors.toList());
    }
    
    /**
     * Map Course entity to CourseResponse DTO
     */
    private CourseResponse mapToCourseResponse(Course course) {
        return CourseResponse.builder()
                .id(course.getId())
                .name(course.getName())
                .type(course.getType())
                .description(course.getDescription())
                .fees(course.getFees())
                .duration(course.getDuration())
                .certificationAvailable(course.getCertificationAvailable())
                .build();
    }
}
