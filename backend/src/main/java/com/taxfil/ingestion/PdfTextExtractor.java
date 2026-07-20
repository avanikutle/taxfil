package com.taxfil.ingestion;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;

@Service
public class PdfTextExtractor {

    public String extractText(File pdfFile, String password) throws IOException {
        try (PDDocument document = PDDocument.load(pdfFile, password)) {
            if (document.isEncrypted() && password == null) {
                throw new IOException("Password required for this document");
            }
            PDFTextStripper stripper = new PDFTextStripper();
            return stripper.getText(document);
        }
    }
}
