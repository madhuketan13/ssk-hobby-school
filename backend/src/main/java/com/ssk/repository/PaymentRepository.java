package com.ssk.repository;

import com.ssk.model.Payment;
import com.ssk.model.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

/**
 * Payment Repository - Data access layer for Payment entity
 */
@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {
    
    /**
     * Find all payments for an enrollment
     * @param enrollmentId Enrollment ID
     * @return List of payments
     */
    List<Payment> findByEnrollmentId(Long enrollmentId);
    
    /**
     * Find payment by transaction ID
     * @param transactionId Transaction ID
     * @return Optional Payment
     */
    Optional<Payment> findByTransactionId(String transactionId);
    
    /**
     * Find payments by status
     * @param status Payment status
     * @return List of payments
     */
    List<Payment> findByStatus(PaymentStatus status);
    
    /**
     * Find payments between dates
     * @param startDate Start date
     * @param endDate End date
     * @return List of payments
     */
    List<Payment> findByPaymentDateBetween(LocalDateTime startDate, LocalDateTime endDate);
    
    /**
     * Find all payments for a student across all enrollments
     * @param studentId Student ID
     * @return List of payments
     */
    @Query("SELECT p FROM Payment p " +
           "JOIN p.enrollment e " +
           "WHERE e.student.id = :studentId " +
           "ORDER BY p.paymentDate DESC")
    List<Payment> findByStudentId(Long studentId);
}
