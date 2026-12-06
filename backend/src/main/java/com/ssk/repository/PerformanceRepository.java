package com.ssk.repository;

import com.ssk.model.Performance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

/**
 * Performance Repository - Data access layer for Performance entity
 */
@Repository
public interface PerformanceRepository extends JpaRepository<Performance, Long> {
    
    /**
     * Find performances after a specific date
     * @param date Date to filter from
     * @return List of upcoming performances
     */
    List<Performance> findByDateAfterOrderByDateAsc(LocalDate date);
    
    /**
     * Find performances before a specific date
     * @param date Date to filter until
     * @return List of past performances
     */
    List<Performance> findByDateBeforeOrderByDateDesc(LocalDate date);
    
    /**
     * Find performances between dates
     * @param startDate Start date
     * @param endDate End date
     * @return List of performances
     */
    List<Performance> findByDateBetweenOrderByDateAsc(LocalDate startDate, LocalDate endDate);
    
    /**
     * Find performances by location
     * @param location Location name
     * @return List of performances
     */
    List<Performance> findByLocationContainingIgnoreCase(String location);
}
