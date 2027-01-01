
package com.aetheris.passenger.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class PassengerResponse {

    private Long id;
    private Long userId;
    private String firstName;
    private String lastName;
    private String email;
    private String phoneNumber;
    private LocalDate dateOfBirth;
    private String nationality;
    private String passportNumber;
    private String passportCountry;
    private LocalDate passportExpiryDate;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public PassengerResponse() {
    }

    public PassengerResponse(
            Long id,
            Long userId,
            String firstName,
            String lastName,
            String email,
            String phoneNumber,
            LocalDate dateOfBirth,
            String nationality,
            String passportNumber,
            String passportCountry,
            LocalDate passportExpiryDate,
            LocalDateTime createdAt,
            LocalDateTime updatedAt
    ) {
        this.id = id;
        this.userId = userId;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.phoneNumber = phoneNumber;
        this.dateOfBirth = dateOfBirth;
        this.nationality = nationality;
        this.passportNumber = passportNumber;
        this.passportCountry = passportCountry;
        this.passportExpiryDate = passportExpiryDate;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() { return id; }
    public Long getUserId() { return userId; }
    public String getFirstName() { return firstName; }
    public String getLastName() { return lastName; }
    public String getEmail() { return email; }
    public String getPhoneNumber() { return phoneNumber; }
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public String getNationality() { return nationality; }
    public String getPassportNumber() { return passportNumber; }
    public String getPassportCountry() { return passportCountry; }
    public LocalDate getPassportExpiryDate() { return passportExpiryDate; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
