package com.taxfil.ingestion.parser;

import java.util.Map;

public interface TaxDocumentParser {
    boolean supports(String documentType);
    Map<String, Object> parse(String rawText);
    java.math.BigDecimal calculateConfidence(Map<String, Object> parsedFields, String rawText);
}
