package com.taxfil.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.util.Map;

@Entity
@Table(name = "document_extraction")
public class DocumentExtraction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @OneToOne
    @JoinColumn(name = "document_id", nullable = false)
    private TaxDocument document;

    @Column(name = "raw_text")
    private String rawText;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "parsed_candidates")
    private Map<String, Object> parsedCandidates;

    @Column(name = "confidence_score")
    private java.math.BigDecimal confidenceScore;

    @Column(name = "review_status")
    private String reviewStatus; // PENDING_REVIEW, CONFIRMED, REJECTED

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "validation_issues")
    private Map<String, Object> validationIssues;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public TaxDocument getDocument() { return document; }
    public void setDocument(TaxDocument document) { this.document = document; }
    public String getRawText() { return rawText; }
    public void setRawText(String rawText) { this.rawText = rawText; }
    public Map<String, Object> getParsedCandidates() { return parsedCandidates; }
    public void setParsedCandidates(Map<String, Object> parsedCandidates) { this.parsedCandidates = parsedCandidates; }
    public java.math.BigDecimal getConfidenceScore() { return confidenceScore; }
    public void setConfidenceScore(java.math.BigDecimal confidenceScore) { this.confidenceScore = confidenceScore; }
    public String getReviewStatus() { return reviewStatus; }
    public void setReviewStatus(String reviewStatus) { this.reviewStatus = reviewStatus; }
    public Map<String, Object> getValidationIssues() { return validationIssues; }
    public void setValidationIssues(Map<String, Object> validationIssues) { this.validationIssues = validationIssues; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
