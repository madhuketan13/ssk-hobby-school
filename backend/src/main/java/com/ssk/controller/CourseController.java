package com.ssk.controller;

import com.ssk.dto.ApiResponse;
import com.ssk.dto.CourseResponse;
import com.ssk.service.CourseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Course Controller
 * Principal Engineer Standard: Public endpoints for course browsing
 */
@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
public class CourseController {
    
    private final CourseService courseService;
    
    /**
     * Get all courses
     * GET /api/courses
     */
    @GetMapping
    public ResponseEntity<ApiResponse<List<CourseResponse>>> getAllCourses() {
        List<CourseResponse> courses = courseService.getAllCourses();
        return ResponseEntity.ok(ApiResponse.success(courses));
    }
    
    /**
     * Get course by ID
     * GET /api/courses/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<CourseResponse>> getCourseById(@PathVariable Long id) {
        CourseResponse course = courseService.getCourseById(id);
        return ResponseEntity.ok(ApiResponse.success(course));
    }
    
    /**
     * Get courses by type (MUSIC or DANCE)
     * GET /api/courses/type/{type}
     */
    @GetMapping("/type/{type}")
    public ResponseEntity<ApiResponse<List<CourseResponse>>> getCoursesByType(
            @PathVariable String type
    ) {
        List<CourseResponse> courses = courseService.getCoursesByType(type);
        return ResponseEntity.ok(ApiResponse.success(courses));
    }
}
