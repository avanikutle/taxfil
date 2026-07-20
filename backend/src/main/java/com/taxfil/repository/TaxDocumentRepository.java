package com.taxfil.repository;

import com.taxfil.domain.TaxDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface TaxDocumentRepository extends JpaRepository<TaxDocument, Integer> {
}
