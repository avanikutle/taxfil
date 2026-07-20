package com.taxfil.ingestion;

import org.springframework.stereotype.Service;

@Service
public class DocumentClassifier {

    public String classify(String rawText) {
        if (rawText == null) return "UNKNOWN";
        String text = rawText.toUpperCase();
        
        if (text.contains("FORM NO. 16") || text.contains("PART A") && text.contains("CERTIFICATE UNDER SECTION 203")) {
            return "FORM_16";
        } else if (text.contains("BROKER") && (text.contains("P&L") || text.contains("PROFIT AND LOSS"))) {
            return "BROKER_PNL";
        } else if (text.contains("CAPITAL GAINS") || text.contains("SCHEDULE CG")) {
            return "CAPITAL_GAINS";
        }
        return "UNKNOWN";
    }
}
