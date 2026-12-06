package com.ssk.repository;

import com.ssk.model.Course;
import com.ssk.model.CourseType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Course Repository - Data access layer for Course entity
 */
@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {
    
    /**
     * Find course by name
     * @param name Course name
     * @return Optional Course
     */
    Optional<Course> findByName(String name);
    
    /**
     * Find all courses by type (MUSIC or DANCE)
     * @param type Course type
     * @return List of courses
     */
    List<Course> findByType(CourseType type);
    
    /**
     * Find all active courses
     * @param active Active status
     * @return List of active courses
     */
    List<Course> findByActive(Boolean active);
    
    /**
     * Find active courses by type
     * @param type Course type
     * @param active Active status
     * @return List of active courses of given type
     */
    List<Course> findByTypeAndActive(CourseType type, Boolean active);
    
    /**
     * Find courses with certification available
     * @param certificationAvailable Certification availability
     * @return List of courses
     */
    List<Course> findByCertificationAvailable(Boolean certificationAvailable);
}
