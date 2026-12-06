package com.ssk.repository;

import com.ssk.model.User;
import com.ssk.model.UserRole;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * User Repository - Data access layer for User entity
 * Principal Engineer Standard: Use derived query methods and custom queries
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    /**
     * Find user by email (used for authentication)
     * @param email User email
     * @return Optional User
     */
    Optional<User> findByEmail(String email);
    
    /**
     * Check if user exists by email
     * @param email User email
     * @return true if exists
     */
    boolean existsByEmail(String email);
    
    /**
     * Find all users by role
     * @param role User role
     * @return List of users
     */
    List<User> findByRole(UserRole role);
    
    /**
     * Find active users
     * @param active Active status
     * @return List of active users
     */
    List<User> findByActive(Boolean active);
    
    /**
     * Find user with student profile eagerly loaded
     * @param id User ID
     * @return Optional User with student
     */
    @Query("SELECT u FROM User u LEFT JOIN FETCH u.student WHERE u.id = :id")
    Optional<User> findByIdWithStudent(Long id);
}
