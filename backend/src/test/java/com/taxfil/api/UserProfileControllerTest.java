package com.taxfil.api;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.taxfil.domain.UserProfile;
import com.taxfil.repository.UserProfileRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
public class UserProfileControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserProfileRepository userProfileRepository;

    @Test
    public void testCreateFromPrefillJson() throws Exception {
        // Load the sample JSON from the data directory
        Path jsonPath = Paths.get("data/ACLLP9947P-Prefill-2026-20_61_2026_22_27.json");
        byte[] content = Files.readAllBytes(jsonPath);

        MockMultipartFile file = new MockMultipartFile(
                "file",
                "ACLLP9947P-Prefill.json",
                "application/json",
                content
        );

        MvcResult result = mockMvc.perform(MockMvcRequestBuilders.multipart("/api/v1/users/prefill")
                .file(file))
                .andExpect(status().isOk())
                .andReturn();

        String response = result.getResponse().getContentAsString();
        assertTrue(response.contains("User profile created successfully"));

        // Verify data in repository
        Optional<UserProfile> savedProfile = userProfileRepository.findByPan("ACLLP9947P");
        assertTrue(savedProfile.isPresent());

        UserProfile profile = savedProfile.get();
        assertEquals("LINGA REDDY", profile.getFirstName());
        assertEquals("MEDHAK", profile.getLastName());
        assertEquals("VENKAT REDDY MEDHAK", profile.getFatherName());
        assertEquals("1983-01-05", profile.getDob().toString());
        assertEquals("NxgxNzQ1Mzg1NDc5", profile.getAadhaar());
        assertEquals("8977271154", profile.getMobileNo());
        assertEquals("LINGA.MEDHAK@gmail.com", profile.getEmail());
        assertEquals("RES", profile.getResidentialStatus());
        assertEquals("6-2-1191/B/1 RAGVA Nagar(Old VT Colony)", profile.getAddressLine1());
        assertEquals("MEDHAK H.O", profile.getAddressCity());
        assertEquals("36", profile.getAddressState());
        assertEquals("508001", profile.getAddressPincode());
        assertEquals("31256417120", profile.getBankAccountNo());
        assertEquals("STATE BANK OF INDIA", profile.getBankName());
        assertEquals("SBIN0012971", profile.getBankIfsc());
    }
}
