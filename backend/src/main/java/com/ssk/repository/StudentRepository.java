package com.ssk.repository;

import com.ssk.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Student Repository - Data access layer for Student entity
 */
@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    
    /**
     * Find student by user ID
     * @param userId User ID
     * @return Optional Student
     */
    Optional<Student> findByUserId(Long userId);
    
    /**
     * Find student with enrollments eagerly loaded
     * @param id Student ID
     * @return Optional Student with enrollments
     */
    @Query("SELECT s FROM Student s LEFT JOIN FETCH s.enrollments WHERE s.id = :id")
    Optional<Student> findByIdWithEnrollments(Long id);
}
