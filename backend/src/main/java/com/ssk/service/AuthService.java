package com.ssk.service;

import com.ssk.dto.*;
import com.ssk.model.*;
import com.ssk.repository.CourseRepository;
import com.ssk.repository.EnrollmentRepository;
import com.ssk.repository.StudentRepository;
import com.ssk.repository.UserRepository;
import com.ssk.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

/**
 * Authentication Service
 * Principal Engineer Standard: Transactional service with proper error handling
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {
    
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final CourseRepository courseRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;
    
    /**
     * User login
     */
    public AuthResponse login(LoginRequest request) {
        log.info("Login attempt for user: {}", request.getEmail());
        
        // Authenticate user
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        
        // Fetch user
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail());
        
        log.info("User logged in successfully: {}", user.getEmail());
        
        return AuthResponse.builder()
                .token(token)
                .user(mapToUserResponse(user))
                .build();
    }
    
    /**
     * User registration with course enrollment
     */
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        log.info("Registration attempt for email: {}", request.getEmail());
        
        // Check if user already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }
        
        // Create user
        User user = User.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .name(request.getName())
                .phone(request.getPhone())
                .role(UserRole.USER)
                .active(true)
                .build();
        
        user = userRepository.save(user);
        log.info("User created: {}", user.getEmail());
        
        // Create student profile
        Student student = Student.builder()
                .user(user)
                .dob(request.getDob())
                .address(request.getAddress())
                .emergencyContact(request.getEmergencyContact())
                .enrollments(new ArrayList<>())
                .build();
        
        student = studentRepository.save(student);
        log.info("Student profile created for user: {}", user.getEmail());
        
        // Enroll in selected courses
        for (Long courseId : request.getCourseIds()) {
            Course course = courseRepository.findById(courseId)
                    .orElseThrow(() -> new RuntimeException("Course not found: " + courseId));
            
            Enrollment enrollment = Enrollment.builder()
                    .student(student)
                    .course(course)
                    .status(EnrollmentStatus.PENDING)
                    .build();
            
            enrollmentRepository.save(enrollment);
            log.info("Enrolled user {} in course: {}", user.getEmail(), course.getName());
        }
        
        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail());
        
        log.info("Registration successful for user: {}", user.getEmail());
        
        return AuthResponse.builder()
                .token(token)
                .user(mapToUserResponse(user))
                .build();
    }
    
    /**
     * Get current user from email
     */
    public UserResponse getCurrentUser(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        return mapToUserResponse(user);
    }
    
    /**
     * Map User entity to UserResponse DTO
     */
    private UserResponse mapToUserResponse(User user) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .name(user.getName())
                .phone(user.getPhone())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .build();
    }
}
