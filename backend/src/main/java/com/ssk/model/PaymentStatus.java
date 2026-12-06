package com.ssk.model;

/**
 * Payment status tracking
 */
public enum PaymentStatus {
    PENDING,      // Payment initiated but not completed
    COMPLETED,    // Payment successful
    FAILED,       // Payment failed
    REFUNDED      // Payment refunded
}
