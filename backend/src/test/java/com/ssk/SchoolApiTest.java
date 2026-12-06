package com.ssk;

import com.fasterxml.jackson.databind.ObjectMapper;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import java.util.Base64;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest(properties = {"spring.datasource.url=jdbc:sqlite::memory:", "spring.datasource.hikari.maximum-pool-size=1"})
@ActiveProfiles("dev")
@AutoConfigureMockMvc
class SchoolApiTest {
    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;
    static final String adminPassword = UUID.randomUUID().toString();

    @DynamicPropertySource
    static void secrets(DynamicPropertyRegistry properties) {
        properties.add("jwt.secret", () -> Base64.getEncoder().encodeToString(
                Keys.secretKeyFor(SignatureAlgorithm.HS256).getEncoded()));
        properties.add("ADMIN_PASSWORD", () -> adminPassword);
    }

    @Test
    void registerAndSignIn() throws Exception {
        var courses = mvc.perform(get("/api/courses")).andExpect(status().isOk())
                .andExpect(jsonPath("$.data.length()").value(6)).andReturn();
        var id = json.readTree(courses.getResponse().getContentAsString()).at("/data/0/id").asLong();
        var password = UUID.randomUUID().toString();
        mvc.perform(post("/api/auth/register").contentType("application/json").content("""
                {"name":"Test User","email":"student@example.test","password":"%s","phone":"1234567890",
                 "dob":"2000-01-01","address":"Test address","emergencyContact":"1234567891","courseIds":[%d]}
                """.formatted(password, id))).andExpect(status().isOk()).andExpect(jsonPath("$.data.token").isString());
        verifyLogin("student@example.test", password, "USER");
        verifyLogin("admin@ssk.com", adminPassword, "ADMIN");
    }

    private void verifyLogin(String email, String password, String role) throws Exception {
        var response = mvc.perform(post("/api/auth/login").contentType("application/json")
                .content(json.writeValueAsString(java.util.Map.of("email", email, "password", password))))
                .andExpect(status().isOk()).andReturn();
        var token = json.readTree(response.getResponse().getContentAsString()).at("/data/token").asText();
        mvc.perform(get("/api/auth/me").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk()).andExpect(jsonPath("$.data.email").value(email))
                .andExpect(jsonPath("$.data.role").value(role));
    }

    @Test
    void protectsProfileAndAllowsFrontendPreflight() throws Exception {
        mvc.perform(get("/api/auth/me")).andExpect(status().isForbidden());
        mvc.perform(options("/api/auth/me").header("Origin", "http://localhost:3000")
                .header("Access-Control-Request-Method", "GET")
                .header("Access-Control-Request-Headers", "Authorization"))
                .andExpect(status().isOk()).andExpect(header().string("Access-Control-Allow-Origin", "http://localhost:3000"));
    }
}
