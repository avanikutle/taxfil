package com.taxfil.domain;

import jakarta.persistence.*;
import java.time.LocalDateTime;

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

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }
    public UserProfile getUserProfile() { return userProfile; }
    public void setUserProfile(UserProfile userProfile) { this.userProfile = userProfile; }
    public String getAssessmentYear() { return assessmentYear; }
    public void setAssessmentYear(String assessmentYear) { this.assessmentYear = assessmentYear; }
    public String getFinancialYear() { return financialYear; }
    public void setFinancialYear(String financialYear) { this.financialYear = financialYear; }
    public String getTaxRegime() { return taxRegime; }
    public void setTaxRegime(String taxRegime) { this.taxRegime = taxRegime; }
    public String getRecommendedItr() { return recommendedItr; }
    public void setRecommendedItr(String recommendedItr) { this.recommendedItr = recommendedItr; }
    public String getSelectedItr() { return selectedItr; }
    public void setSelectedItr(String selectedItr) { this.selectedItr = selectedItr; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
