package com.taxfil.api;

import com.taxfil.domain.UserProfile;
import com.taxfil.repository.UserProfileRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserProfileRepository userProfileRepository;

    public AuthController(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String pan = credentials.get("pan");
        String password = credentials.get("password");

        if (pan == null || password == null || !pan.equals(password)) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials. Use PAN as username and password."));
        }

        Optional<UserProfile> profileOpt = userProfileRepository.findByPan(pan);
        if (profileOpt.isPresent()) {
            return ResponseEntity.ok(Map.of(
                "message", "Login successful",
                "userId", profileOpt.get().getId(),
                "isNewUser", false
            ));
        } else {
            // New user, return flag to trigger onboarding
            return ResponseEntity.ok(Map.of(
                "message", "New user detected",
                "pan", pan,
                "isNewUser", true
            ));
        }
    }
}
