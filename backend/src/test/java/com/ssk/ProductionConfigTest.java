package com.ssk;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.boot.env.YamlPropertySourceLoader;
import org.springframework.core.env.MapPropertySource;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.io.ClassPathResource;

class ProductionConfigTest {

    private static StandardEnvironment environmentWith(Map<String, Object> variables) throws IOException {
        var environment = new StandardEnvironment();
        environment.getPropertySources().addFirst(new MapPropertySource("variables", variables));
        environment.getPropertySources().addLast(
                new YamlPropertySourceLoader().load("prod", new ClassPathResource("application-prod.yml")).get(0));
        return environment;
    }

    @Test
    void buildsCloudSqlUrlFromInstanceConnectionName() throws IOException {
        var environment = environmentWith(Map.of("CLOUD_SQL_INSTANCE", "project:asia-south1:db"));

        assertThat(environment.getProperty("spring.datasource.url")).isEqualTo(
                "jdbc:mysql:///ssk_school?cloudSqlInstance=project:asia-south1:db"
                        + "&socketFactory=com.google.cloud.sql.mysql.SocketFactory");
    }

    @Test
    void explicitUrlOverridesCloudSqlSettings() throws IOException {
        var environment = environmentWith(Map.of("DB_URL", "jdbc:mysql://db.example.test:3306/school"));

        assertThat(environment.getProperty("spring.datasource.url"))
                .isEqualTo("jdbc:mysql://db.example.test:3306/school");
    }

    @Test
    void productionDoesNotLogSqlStatements() throws IOException {
        var environment = environmentWith(Map.of());

        assertThat(environment.getProperty("logging.level.org.hibernate.SQL")).isEqualTo("WARN");
    }
}
