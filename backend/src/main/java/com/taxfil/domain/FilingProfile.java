package com.taxfil.domain;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "filing_profile")
public class FilingProfile {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private UserProfile userProfile;

    @Column(name = "assessment_year", nullable = false)
    private String assessmentYear;

    @Column(name = "financial_year", nullable = false)
    private String financialYear;

    @Column(name = "tax_regime")
    private String taxRegime;

    @Column(name = "recommended_itr")
    private String recommendedItr;

    @Column(name = "selected_itr")
    private String selectedItr;

    @Column(name = "status")
    private String status;

    @Column(name = "created_at", insertable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at", insertable = false, updatable = false)
    private LocalDateTime updatedAt;
}
