package com.taxfil.api;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.taxfil.domain.UserProfile;
import com.taxfil.repository.UserProfileRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/users")
@CrossOrigin(origins = "*")
public class UserProfileController {

    private final UserProfileRepository userProfileRepository;
    private final ObjectMapper objectMapper;

    public UserProfileController(UserProfileRepository userProfileRepository, ObjectMapper objectMapper) {
        this.userProfileRepository = userProfileRepository;
        this.objectMapper = objectMapper;
    }

    @PostMapping("/prefill")
    public ResponseEntity<?> createFromPrefill(@RequestParam("file") MultipartFile file) {
        try {
            JsonNode root = objectMapper.readTree(file.getInputStream());
            JsonNode personalInfo = root.path("personalInfo");
            
            if (personalInfo.isMissingNode()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Invalid Prefill JSON. Missing personalInfo block."));
            }

            String pan = personalInfo.path("pan").asText();
            UserProfile profile = userProfileRepository.findByPan(pan).orElse(new UserProfile());
            profile.setPan(pan);
            if (profile.getPasswordHash() == null) {
                profile.setPasswordHash(pan); // Default password
            }
            
            profile.setAadhaar(personalInfo.path("aadhaarCardNo").asText(null));
            profile.setFatherName(personalInfo.path("fatherName").asText(null));
            
            String dobStr = personalInfo.path("dob").asText(null);
            if (dobStr != null && !dobStr.isEmpty()) {
                profile.setDob(java.time.LocalDate.parse(dobStr));
            }

            JsonNode assesseeName = personalInfo.path("assesseeName");
            profile.setFirstName(assesseeName.path("firstName").asText(null));
            profile.setLastName(assesseeName.path("surNameOrOrgName").asText(null));
            
            JsonNode address = personalInfo.path("address");
            if (!address.isMissingNode()) {
                profile.setEmail(address.path("emailAddress").asText(null));
                profile.setMobileNo(address.path("mobileNo").asText(null));
                profile.setAddressLine1(address.path("residenceNo").asText("") + " " + address.path("residenceName").asText(""));
                profile.setAddressCity(address.path("cityOrTownOrDistrict").asText(null));
                profile.setAddressState(address.path("stateCode").asText(null));
                profile.setAddressPincode(address.path("pinCode").asText(null));
            }
            
            JsonNode filingStatus = personalInfo.path("filingStatus");
            if (!filingStatus.isMissingNode()) {
                profile.setResidentialStatus(filingStatus.path("residentialStatus").asText(null));
            }

            JsonNode bankAccounts = root.path("bankAccountDtls");
            if (bankAccounts.isArray() && bankAccounts.size() > 0) {
                JsonNode addtnlBankDetails = bankAccounts.get(0).path("addtnlBankDetails");
                if (addtnlBankDetails.isArray() && addtnlBankDetails.size() > 0) {
                    JsonNode primaryBank = addtnlBankDetails.get(0);
                    profile.setBankAccountNo(primaryBank.path("bankAccountNo").asText(null));
                    profile.setBankName(primaryBank.path("bankName").asText(null));
                    profile.setBankIfsc(primaryBank.path("ifsccode").asText(null));
                }
            }

            UserProfile savedProfile = userProfileRepository.save(profile);

            return ResponseEntity.ok(Map.of(
                "message", "User profile created successfully",
                "userId", savedProfile.getId(),
                "pan", savedProfile.getPan()
            ));

        } catch (Exception e) {
            return ResponseEntity.status(500).body(Map.of("error", "Failed to parse Prefill JSON: " + e.getMessage()));
        }
    }
}
