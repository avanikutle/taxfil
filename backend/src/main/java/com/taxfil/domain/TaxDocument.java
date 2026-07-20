package com.taxfil.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "tax_document")
public class TaxDocument {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "filing_id", nullable = false)
    private FilingProfile filingProfile;

    @Column(name = "file_name", nullable = false)
    private String fileName;

    @Column(name = "file_path", nullable = false)
    private String filePath;

    @Column(name = "document_type")
    private String documentType; // FORM_16, BROKER_PNL, CAPITAL_GAINS, UNKNOWN

    @Column(name = "status")
    private String status; // UPLOADED, PARSED, FAILED, PASSWORD_PROTECTED

    @Column(name = "uploaded_at", insertable = false, updatable = false)
    private LocalDateTime uploadedAt;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public FilingProfile getFilingProfile() { return filingProfile; }
    public void setFilingProfile(FilingProfile filingProfile) { this.filingProfile = filingProfile; }
    public String getFileName() { return fileName; }
    public void setFileName(String fileName) { this.fileName = fileName; }
    public String getFilePath() { return filePath; }
    public void setFilePath(String filePath) { this.filePath = filePath; }
    public String getDocumentType() { return documentType; }
    public void setDocumentType(String documentType) { this.documentType = documentType; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getUploadedAt() { return uploadedAt; }
    public void setUploadedAt(LocalDateTime uploadedAt) { this.uploadedAt = uploadedAt; }
}
