package com.taxfil.domain;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import java.util.Map;

@Data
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
    private Double confidenceScore;

    @Column(name = "review_status")
    private String reviewStatus; // PENDING_REVIEW, CONFIRMED, REJECTED

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "validation_issues")
    private Map<String, Object> validationIssues;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;
}
