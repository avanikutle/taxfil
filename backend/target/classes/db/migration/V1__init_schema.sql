CREATE SCHEMA IF NOT EXISTS taxfil;

CREATE TABLE user_profile (
    id SERIAL PRIMARY KEY,
    pan VARCHAR(10) UNIQUE NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    residential_status VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE filing_profile (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES user_profile(id),
    assessment_year VARCHAR(20) NOT NULL,
    financial_year VARCHAR(20) NOT NULL,
    tax_regime VARCHAR(20),
    recommended_itr VARCHAR(20),
    selected_itr VARCHAR(20),
    status VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, assessment_year)
);

CREATE TABLE income_record (
    id SERIAL PRIMARY KEY,
    filing_id INTEGER REFERENCES filing_profile(id),
    income_head VARCHAR(50) NOT NULL,
    description VARCHAR(255),
    amount DECIMAL(15,2) NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE trading_record (
    id SERIAL PRIMARY KEY,
    filing_id INTEGER REFERENCES filing_profile(id),
    trading_type VARCHAR(50) NOT NULL, -- DELIVERY, INTRADAY, FNO, COMMODITY
    broker_name VARCHAR(100),
    turnover DECIMAL(15,2) DEFAULT 0,
    profit DECIMAL(15,2) DEFAULT 0,
    loss DECIMAL(15,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
