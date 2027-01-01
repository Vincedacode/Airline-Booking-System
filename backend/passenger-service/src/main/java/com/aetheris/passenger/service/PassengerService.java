
package com.aetheris.passenger.service;

import com.aetheris.passenger.dto.PassengerRequest;
import com.aetheris.passenger.dto.PassengerResponse;
import com.aetheris.passenger.entity.Passenger;
import com.aetheris.passenger.repository.PassengerRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PassengerService {

    private final PassengerRepository passengerRepository;

    public PassengerService(PassengerRepository passengerRepository) {
        this.passengerRepository = passengerRepository;
    }

    // Create a passenger profile for the authenticated user
    public PassengerResponse createPassenger(
            Long userId,
            PassengerRequest request
    ) {
        if (passengerRepository.existsByUserId(userId)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "A passenger profile already exists for this account"
            );
        }

        Passenger passenger = new Passenger();

        passenger.setUserId(userId);
        updatePassengerFields(passenger, request);

        Passenger savedPassenger = passengerRepository.save(passenger);

        return mapToResponse(savedPassenger);
    }

    // Retrieve the authenticated user's passenger profile
    public PassengerResponse getMyPassengerProfile(Long userId) {

        Passenger passenger = passengerRepository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Passenger profile not found"
                ));

        return mapToResponse(passenger);
    }

    // Update the authenticated user's passenger profile
    public PassengerResponse updatePassenger(
            Long userId,
            PassengerRequest request
    ) {
        Passenger passenger = passengerRepository.findByUserId(userId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Passenger profile not found"
                ));

        updatePassengerFields(passenger, request);

        Passenger updatedPassenger = passengerRepository.save(passenger);

        return mapToResponse(updatedPassenger);
    }

    // Copy request information into the passenger entity
    private void updatePassengerFields(
            Passenger passenger,
            PassengerRequest request
    ) {
        passenger.setFirstName(request.getFirstName());
        passenger.setLastName(request.getLastName());
        passenger.setEmail(request.getEmail());
        passenger.setPhoneNumber(request.getPhoneNumber());
        passenger.setDateOfBirth(request.getDateOfBirth());
        passenger.setNationality(request.getNationality());
        passenger.setPassportNumber(request.getPassportNumber());
        passenger.setPassportCountry(request.getPassportCountry());
        passenger.setPassportExpiryDate(request.getPassportExpiryDate());
    }

    // Convert passenger entity into response DTO
    private PassengerResponse mapToResponse(Passenger passenger) {
        return new PassengerResponse(
                passenger.getId(),
                passenger.getUserId(),
                passenger.getFirstName(),
                passenger.getLastName(),
                passenger.getEmail(),
                passenger.getPhoneNumber(),
                passenger.getDateOfBirth(),
                passenger.getNationality(),
                passenger.getPassportNumber(),
                passenger.getPassportCountry(),
                passenger.getPassportExpiryDate(),
                passenger.getCreatedAt(),
                passenger.getUpdatedAt()
        );
    }
}
