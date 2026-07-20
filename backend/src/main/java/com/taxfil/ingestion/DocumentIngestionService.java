package com.taxfil.ingestion;

import com.taxfil.domain.DocumentExtraction;
import com.taxfil.domain.TaxDocument;
import com.taxfil.ingestion.parser.TaxDocumentParser;
import org.springframework.stereotype.Service;

import java.io.File;
import java.util.List;
import java.util.Map;

@Service
public class DocumentIngestionService {

    private final PdfTextExtractor textExtractor;
    private final DocumentClassifier classifier;
    private final List<TaxDocumentParser> parsers;

    public DocumentIngestionService(PdfTextExtractor textExtractor, 
                                    DocumentClassifier classifier, 
                                    List<TaxDocumentParser> parsers) {
        this.textExtractor = textExtractor;
        this.classifier = classifier;
        this.parsers = parsers;
    }

    public DocumentExtraction processDocument(TaxDocument document, File file, String password) throws Exception {
        // 1. Text Extraction
        String rawText = textExtractor.extractText(file, password);
        
        // 2. OCR Fallback (Mocked out for this prototype)
        if (rawText == null || rawText.trim().isEmpty()) {
            rawText = performOcr(file);
        }

        // 3. Document Classification
        String docType = classifier.classify(rawText);
        document.setDocumentType(docType);

        // 4. Parsing and Field Extraction
        Map<String, Object> parsedFields = null;
        java.math.BigDecimal confidenceScore = java.math.BigDecimal.ZERO;

        for (TaxDocumentParser parser : parsers) {
            if (parser.supports(docType)) {
                parsedFields = parser.parse(rawText);
                confidenceScore = parser.calculateConfidence(parsedFields, rawText);
                break;
            }
        }

        // 5. Create Extraction Record
        DocumentExtraction extraction = new DocumentExtraction();
        extraction.setDocument(document);
        extraction.setRawText(rawText);
        extraction.setParsedCandidates(parsedFields);
        extraction.setConfidenceScore(confidenceScore);
        extraction.setReviewStatus("PENDING_REVIEW");
        
        return extraction;
    }

    private String performOcr(File file) {
        // In a real scenario, invoke Tess4J here.
        return "MOCKED_OCR_TEXT: Form 16 detected from image.";
    }
}
