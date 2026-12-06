package com.ssk.config;

import com.ssk.model.Course;
import com.ssk.model.CourseType;
import com.ssk.model.User;
import com.ssk.model.UserRole;
import com.ssk.repository.CourseRepository;
import com.ssk.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;

/**
 * Data Initialization
 * Principal Engineer Standard: Seed database with initial data
 */
@Configuration
@RequiredArgsConstructor
@Slf4j
public class DataInitializer {
    
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final PasswordEncoder passwordEncoder;
    
    @Bean
    public CommandLineRunner initData(@Value("${ADMIN_PASSWORD:}") String adminPassword) {
        return args -> {
            // Create admin user if doesn't exist
            if (!adminPassword.isBlank() && !userRepository.existsByEmail("admin@ssk.com")) {
                if (adminPassword.length() < 12) {
                    throw new IllegalArgumentException("ADMIN_PASSWORD must contain at least 12 characters");
                }
                User admin = User.builder()
                        .email("admin@ssk.com")
                        .password(passwordEncoder.encode(adminPassword))
                        .name("Administrator")
                        .phone("9999999999")
                        .role(UserRole.ADMIN)
                        .active(true)
                        .build();
                userRepository.save(admin);
                log.info("Admin user created");
            }
            
            // Create courses if they don't exist
            if (courseRepository.count() == 0) {
                // Music Courses
                courseRepository.save(Course.builder()
                        .name("Veena")
                        .type(CourseType.MUSIC)
                        .description("Learn traditional Indian classical music with Veena")
                        .fees(new BigDecimal("2000"))
                        .duration("6 months")
                        .certificationAvailable(false)
                        .active(true)
                        .build());
                
                courseRepository.save(Course.builder()
                        .name("Guitar")
                        .type(CourseType.MUSIC)
                        .description("Master acoustic and electric guitar with Trinity London certification")
                        .fees(new BigDecimal("2500"))
                        .duration("6 months")
                        .certificationAvailable(true)
                        .active(true)
                        .build());
                
                courseRepository.save(Course.builder()
                        .name("Keyboard")
                        .type(CourseType.MUSIC)
                        .description("Learn keyboard and piano with Trinity London certification")
                        .fees(new BigDecimal("2500"))
                        .duration("6 months")
                        .certificationAvailable(true)
                        .active(true)
                        .build());
                
                // Dance Courses
                courseRepository.save(Course.builder()
                        .name("Bharatanatyam")
                        .type(CourseType.DANCE)
                        .description("Traditional South Indian classical dance form")
                        .fees(new BigDecimal("3000"))
                        .duration("1 year")
                        .certificationAvailable(false)
                        .active(true)
                        .build());
                
                courseRepository.save(Course.builder()
                        .name("Kuchipudi")
                        .type(CourseType.DANCE)
                        .description("Classical Indian dance from Andhra Pradesh")
                        .fees(new BigDecimal("3000"))
                        .duration("1 year")
                        .certificationAvailable(false)
                        .active(true)
                        .build());
                
                courseRepository.save(Course.builder()
                        .name("Western Dance")
                        .type(CourseType.DANCE)
                        .description("Contemporary and modern Western dance styles")
                        .fees(new BigDecimal("2500"))
                        .duration("6 months")
                        .certificationAvailable(false)
                        .active(true)
                        .build());
                
                log.info("Courses initialized successfully");
            }
        };
    }
}
