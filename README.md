# TaxFil - Indian Personal Income Tax Preparation Application

TaxFil is a modern, premium web application built for Indian personal income tax preparation, specifically focused on Assessment Year 2026-27 (Financial Year 2025-26). It provides an intelligent filing workspace tailored for individual taxpayers.

## Core Features (Phase 1 Prototype)
- **ITR Form Recommendation Engine**: A dynamic wizard that determines whether you should file ITR-1, ITR-2, ITR-3, or ITR-4 based on your income sources (Salary, House Property, Capital Gains, etc.).
- **Hybrid Tax-Entry Architecture**: Complete flexibility for data entry. Every section supports:
  1. Importing Data (via Prefill JSON or PDF)
  2. Entering data manually
  3. Editing imported values without locking fields
- **Data Provenance Tracking**: Clear visibility into where your data came from (e.g., `IMPORTED_PREFILL_JSON`, `MANUAL_ENTRY`) so you always know the source of truth.
- **Intelligent Document Ingestion**: 
  - **Prefill JSON**: Upload your `Prefill JSON` from the Income Tax Portal to instantly populate your personal and tax information.
  - **PDF Parsing**: Upload Form 16, AIS, or Broker P&L statements. The system uses Apache PDFBox to extract text, classify the document, and assign a confidence score to extracted fields.
  - **Review & Confirm UI**: Extracted data is routed into a mandatory review step where users must confirm or edit fields before saving.
  - **Password Handling**: Automatically prompts for a password if an uploaded PDF is encrypted.

## Tech Stack
### Frontend
- **Framework**: React 18 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Premium glassmorphism, modern design)
- **Routing**: React Router DOM v6
- **Icons**: Lucide React

### Backend
- **Framework**: Spring Boot 3.3.x
- **Language**: Java 21
- **Database**: PostgreSQL (Schema: `taxfil`)
- **Data Access**: Spring Data JPA & Hibernate
- **Migrations**: Flyway
- **PDF Extraction**: Apache PDFBox

## Project Structure
This repository is organized as a monorepo:
- `/frontend`: Contains the React + Vite web application.
- `/backend`: Contains the Spring Boot 3 + Java 21 REST API server.

## Getting Started

### Prerequisites
- Node.js (v18+)
- Java 21
- Maven
- PostgreSQL running on localhost:5432 (Database name: `fno_oms`, Schema: `taxfil`)

### Running the Backend
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Start the Spring Boot server:
   ```bash
   mvn spring-boot:run
   ```
   *Note: Flyway will automatically run the schema migrations on startup. The API will be available on `http://localhost:8081`.*

### Running the Frontend
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *The UI will be available on `http://localhost:5173`.*

## Testing the Prototype
1. Open `http://localhost:5173/login` in your browser.
2. **Login**: Enter `ACLLP9947P` as the PAN and Password.
3. **Onboarding**: Upload the sample prefill JSON file located in `backend/data/ACLLP9947P-Prefill-2026-20_61_2026_22_27.json`.
4. **Filing Dashboard**: After uploading, you will be redirected to the dashboard where you can see the Hybrid Personal Information UI populated with your data!
