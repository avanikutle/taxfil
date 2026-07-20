package com.taxfil.api;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/filings")
@CrossOrigin(origins = "*") // For development only
public class RecommendationController {

    @PostMapping("/{userId}/recommendation")
    public ResponseEntity<?> getRecommendation(@PathVariable Integer userId, @RequestBody Map<String, Object> answers) {
        // Mocked Rules Engine logic for Phase 1
        String recommendedForm = "ITR-1";
        List<String> reasons = List.of("Salary income detected", "No capital gains detected");

        if (answers.containsKey("capitalGains") && (Boolean) answers.get("capitalGains")) {
            recommendedForm = "ITR-2";
            reasons = List.of("Capital gains detected, ITR-1 not applicable");
        }
        
        if (answers.containsKey("intraday") && (Boolean) answers.get("intraday")) {
            recommendedForm = "ITR-3";
            reasons = List.of("Intraday trading detected (Business Income), requires ITR-3");
        }

        return ResponseEntity.ok(Map.of(
            "recommendedForm", recommendedForm,
            "reasons", reasons
        ));
    }
}
