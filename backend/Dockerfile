FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /workspace
COPY pom.xml .
COPY src src
RUN mvn -B verify

FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /workspace/target/ssk-backend-1.0.0.jar app.jar
ENV SPRING_PROFILES_ACTIVE=prod
USER 10001:10001
# Size the heap from the container limit and let Cloud Run replace the instance on OOM.
ENTRYPOINT ["java", "-XX:MaxRAMPercentage=75", "-XX:+ExitOnOutOfMemoryError", "-jar", "/app/app.jar"]
