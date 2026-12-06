package com.ssk.model;

/**
 * Enrollment status lifecycle
 */
public enum EnrollmentStatus {
    PENDING,      // Waiting for payment or approval
    ACTIVE,       // Currently enrolled and attending
    COMPLETED,    // Successfully completed the course
    CANCELLED     // Enrollment cancelled
}
