package com.ssk.dto;

import com.ssk.model.CourseType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

/**
 * Course Response DTO
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CourseResponse {
    
    private Long id;
    private String name;
    private CourseType type;
    private String description;
    private BigDecimal fees;
    private String duration;
    private Boolean certificationAvailable;
}
