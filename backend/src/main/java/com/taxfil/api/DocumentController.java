package com.taxfil.api;

import com.taxfil.domain.DocumentExtraction;
import com.taxfil.domain.FilingProfile;
import com.taxfil.domain.TaxDocument;
import com.taxfil.ingestion.DocumentIngestionService;
import com.taxfil.repository.DocumentExtractionRepository;
import com.taxfil.repository.TaxDocumentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/filings")
@CrossOrigin(origins = "*")
public class DocumentController {

    private final DocumentIngestionService ingestionService;
    private final TaxDocumentRepository documentRepository;
    private final DocumentExtractionRepository extractionRepository;

    public DocumentController(DocumentIngestionService ingestionService, 
                              TaxDocumentRepository documentRepository, 
                              DocumentExtractionRepository extractionRepository) {
        this.ingestionService = ingestionService;
        this.documentRepository = documentRepository;
        this.extractionRepository = extractionRepository;
    }

    @PostMapping("/{filingId}/documents")
    public ResponseEntity<?> uploadDocument(@PathVariable Integer filingId, 
                                            @RequestParam("file") MultipartFile file) {
        try {
            // Mock Saving the file locally
            File tempFile = File.createTempFile("upload_", file.getOriginalFilename());
            file.transferTo(tempFile);

            // Mock Filing Profile
            FilingProfile mockFiling = new FilingProfile();
            mockFiling.setId(filingId);

            TaxDocument doc = new TaxDocument();
            doc.setFilingProfile(mockFiling);
            doc.setFileName(file.getOriginalFilename());
            doc.setFilePath(tempFile.getAbsolutePath());
            doc.setStatus("UPLOADED");
            
            // Note: In real app, we would save to DB here, but for mock without DB setup:
            // documentRepository.save(doc);
            // extractionRepository.save(extraction);
            
            DocumentExtraction extraction = ingestionService.processDocument(doc, tempFile, null);
            doc.setStatus("PARSED");

            return ResponseEntity.ok(Map.of(
                "message", "Document processed",
                "documentType", doc.getDocumentType(),
                "confidenceScore", extraction.getConfidenceScore(),
                "extractedFields", extraction.getParsedCandidates(),
                "status", extraction.getReviewStatus()
            ));

        } catch (Exception e) {
            if (e.getMessage() != null && e.getMessage().contains("Password required")) {
                return ResponseEntity.status(401).body(Map.of("error", "PASSWORD_REQUIRED"));
            }
            return ResponseEntity.status(500).body(Map.of("error", e.getMessage()));
        }
    }

    @PostMapping("/{filingId}/documents/{docId}/unlock")
    public ResponseEntity<?> unlockDocument(@PathVariable Integer filingId, 
                                            @PathVariable Integer docId,
                                            @RequestBody Map<String, String> payload) {
        // Mock unlock
        return ResponseEntity.ok(Map.of("message", "Document unlocked and parsed"));
    }
}
