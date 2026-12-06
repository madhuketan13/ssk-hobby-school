package com.ssk.repository;

import com.ssk.model.Enrollment;
import com.ssk.model.EnrollmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Enrollment Repository - Data access layer for Enrollment entity
 */
@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    
    /**
     * Find all enrollments for a student
     * @param studentId Student ID
     * @return List of enrollments
     */
    List<Enrollment> findByStudentId(Long studentId);
    
    /**
     * Find all enrollments for a course
     * @param courseId Course ID
     * @return List of enrollments
     */
    List<Enrollment> findByCourseId(Long courseId);
    
    /**
     * Find enrollments by status
     * @param status Enrollment status
     * @return List of enrollments
     */
    List<Enrollment> findByStatus(EnrollmentStatus status);
    
    /**
     * Find student's enrollment in a specific course
     * @param studentId Student ID
     * @param courseId Course ID
     * @return List of enrollments (should be 0 or 1)
     */
    List<Enrollment> findByStudentIdAndCourseId(Long studentId, Long courseId);
    
    /**
     * Find student enrollments with specific status
     * @param studentId Student ID
     * @param status Enrollment status
     * @return List of enrollments
     */
    List<Enrollment> findByStudentIdAndStatus(Long studentId, EnrollmentStatus status);
    
    /**
     * Find enrollments with course and student details eagerly loaded
     * @param studentId Student ID
     * @return List of enrollments with details
     */
    @Query("SELECT e FROM Enrollment e " +
           "JOIN FETCH e.course " +
           "JOIN FETCH e.student s " +
           "JOIN FETCH s.user " +
           "WHERE s.id = :studentId")
    List<Enrollment> findByStudentIdWithDetails(Long studentId);
}
