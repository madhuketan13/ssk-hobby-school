package com.ssk.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

/**
 * Student entity - Additional profile information for users
 * Principal Engineer Standard: Separate concerns - User authentication vs Student profile
 */
@Entity
@Table(name = "students")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    /**
     * One-to-One with User - each student has one user account
     */
    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;
    
    @Column(name = "date_of_birth", nullable = false)
    private LocalDate dob;
    
    @Column(nullable = false, columnDefinition = "TEXT")
    private String address;
    
    @Column(name = "emergency_contact", nullable = false, length = 15)
    private String emergencyContact;
    
    /**
     * One-to-Many relationship with Enrollments
     * A student can enroll in multiple courses
     */
    @OneToMany(mappedBy = "student", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<Enrollment> enrollments = new ArrayList<>();
}
