
package com.aetheris.passenger.controller;

import com.aetheris.passenger.dto.PassengerRequest;
import com.aetheris.passenger.dto.PassengerResponse;
import com.aetheris.passenger.service.PassengerService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/passengers")
public class PassengerController {

    private final PassengerService passengerService;

    public PassengerController(PassengerService passengerService) {
        this.passengerService = passengerService;
    }

    // Create passenger profile
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PassengerResponse createPassenger(
            Authentication authentication,
            @Valid @RequestBody PassengerRequest request
    ) {
        Long userId = (Long) authentication.getPrincipal();

        return passengerService.createPassenger(userId, request);
    }

    // Get authenticated user's passenger profile
    @GetMapping("/me")
    public PassengerResponse getMyProfile(
            Authentication authentication
    ) {
        Long userId = (Long) authentication.getPrincipal();

        return passengerService.getMyPassengerProfile(userId);
    }

    // Update authenticated user's passenger profile
    @PutMapping("/me")
    public PassengerResponse updateMyProfile(
            Authentication authentication,
            @Valid @RequestBody PassengerRequest request
    ) {
        Long userId = (Long) authentication.getPrincipal();

        return passengerService.updatePassenger(userId, request);
    }
}
