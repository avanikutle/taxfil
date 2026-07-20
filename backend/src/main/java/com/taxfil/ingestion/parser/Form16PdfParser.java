package com.taxfil.ingestion.parser;

import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;

@Component
public class Form16PdfParser implements TaxDocumentParser {

    @Override
    public boolean supports(String documentType) {
        return "FORM_16".equals(documentType);
    }

    @Override
    public Map<String, Object> parse(String rawText) {
        Map<String, Object> fields = new HashMap<>();
        
        // Mock regex/parsing logic for Phase 1 prototype
        fields.put("employerName", extractMockValue(rawText, "Name and address of the Employer"));
        fields.put("employerPAN", extractMockValue(rawText, "PAN of the Deductor"));
        fields.put("grossSalary", 1250000.00); // Mock value
        fields.put("standardDeduction", 50000.00); // Mock value
        fields.put("taxDeducted", 150000.00); // Mock value

        return fields;
    }

    @Override
    public java.math.BigDecimal calculateConfidence(Map<String, Object> parsedFields, String rawText) {
        // Simple mock confidence scoring
        return java.math.BigDecimal.valueOf(parsedFields.size() > 2 ? 85.5 : 40.0);
    }

    private String extractMockValue(String text, String key) {
        // Very basic placeholder extraction
        if (text != null && text.contains(key)) {
            return "Extracted Company Pvt Ltd"; // Mocked
        }
        return "Unknown";
    }
}
