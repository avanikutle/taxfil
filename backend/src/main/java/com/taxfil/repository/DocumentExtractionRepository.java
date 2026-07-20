package com.taxfil.repository;

import com.taxfil.domain.DocumentExtraction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface DocumentExtractionRepository extends JpaRepository<DocumentExtraction, Integer> {
    Optional<DocumentExtraction> findByDocumentId(Integer documentId);
}
