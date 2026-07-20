CREATE TABLE tax_document (
    id SERIAL PRIMARY KEY,
    filing_id INTEGER REFERENCES filing_profile(id),
    file_name VARCHAR(255) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    document_type VARCHAR(50), -- FORM_16, BROKER_PNL, CAPITAL_GAINS, UNKNOWN
    status VARCHAR(50), -- UPLOADED, PARSED, FAILED, PASSWORD_PROTECTED
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE document_extraction (
    id SERIAL PRIMARY KEY,
    document_id INTEGER REFERENCES tax_document(id),
    raw_text TEXT,
    parsed_candidates JSONB, -- Extracted fields before user confirmation
    confidence_score DECIMAL(5,2), -- 0.0 to 100.0
    review_status VARCHAR(50), -- PENDING_REVIEW, CONFIRMED, REJECTED
    validation_issues JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
