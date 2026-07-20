package com.taxfil.domain;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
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
}
