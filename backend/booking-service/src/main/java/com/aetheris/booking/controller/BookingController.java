
package com.aetheris.booking.controller;

import com.aetheris.booking.dto.BookingRequest;
import com.aetheris.booking.dto.BookingResponse;
import com.aetheris.booking.service.BookingService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingService bookingService;

    public BookingController(BookingService bookingService) {
        this.bookingService = bookingService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public BookingResponse createBooking(
            @Valid @RequestBody BookingRequest request,
            Authentication authentication
    ) {

        Long userId = (Long) authentication.getPrincipal();

        return bookingService.createBooking(userId, request);
    }

    @GetMapping("/me")
    public List<BookingResponse> getMyBookings(
            Authentication authentication
    ) {

        Long userId = (Long) authentication.getPrincipal();

        return bookingService.getMyBookings(userId);
    }

    @GetMapping("/{id}")
    public BookingResponse getBookingById(
            @PathVariable Long id,
            Authentication authentication
    ) {

        Long userId = (Long) authentication.getPrincipal();

        return bookingService.getBookingById(userId, id);
    }

    @PostMapping("/{id}/confirm")
    public BookingResponse confirmBooking(
            @PathVariable Long id,
            Authentication authentication
    ) {

        Long userId = (Long) authentication.getPrincipal();

        return bookingService.confirmBooking(userId, id);
    }
}
