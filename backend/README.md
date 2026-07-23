# TaxFil Backend

This is the backend API for the **TaxFil** web application, built with Java 21 and Spring Boot 3. It serves as the core orchestration layer for data persistence, the Rules Engine, and the Document Ingestion Pipeline.

## Key Architecture

- **Spring Boot 3**: For robust REST APIs.
- **Java 21**: Utilizing modern Java features.
- **PostgreSQL**: Relational storage for structured tax data.
- **Flyway**: Database migrations to manage the schema (`V1`, `V2`, `V3`).
- **Data Provenance**: Specialized schema structure to trace whether a data point was manually entered or imported from a specific tax document (e.g., Prefill JSON, AIS, Form 16).
- **Apache PDFBox**: Core utility powering the `DocumentIngestionService` for extracting and classifying data from uploaded PDFs (Form 16, AIS, Broker P&L).

## Running the Application

### Prerequisites
- Java 21+
- Maven 3.8+
- PostgreSQL running on localhost:5432

### Configuration
By default, the application connects to a PostgreSQL database named `fno_oms` and uses a custom schema `taxfil`. You can modify the database connection properties in `src/main/resources/application.properties`.

### Build & Run
```bash
mvn clean install
mvn spring-boot:run
```

The application will start on port `8081`.

## Core API Endpoints
- `POST /api/v1/auth/login`: Authenticates a user using their PAN.
- `POST /api/v1/users/prefill`: Uploads an Income Tax Prefill JSON to instantiate a new `UserProfile`.
- `POST /api/v1/filings/{userId}/documents`: Upload a tax document (PDF/CSV) to trigger the extraction pipeline.
- `GET /api/v1/filings/{userId}/recommendation`: Calls the Rules Engine to recommend ITR forms.
