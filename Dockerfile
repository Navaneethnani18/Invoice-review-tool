FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /src
COPY pom.xml .
COPY src src
RUN mvn -B clean package
FROM eclipse-temurin:21-jre-jammy
RUN apt-get update && apt-get install -y --no-install-recommends poppler-utils tesseract-ocr-eng tesseract-ocr file && rm -rf /var/lib/apt/lists/*
COPY --from=build /src/target/invoice-review-1.0.0.jar /app.jar
USER 65534:65534
EXPOSE 8080
ENTRYPOINT ["java","-jar","/app.jar"]
