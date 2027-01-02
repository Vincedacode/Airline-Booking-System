
package com.aetheris.booking.service;

import com.aetheris.booking.client.FlightClient;
import com.aetheris.booking.dto.BookingRequest;
import com.aetheris.booking.dto.BookingResponse;
import com.aetheris.booking.dto.FlightResponse;
import com.aetheris.booking.entity.Booking;
import com.aetheris.booking.repository.BookingRepository;

import feign.FeignException;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final FlightClient flightClient;

    public BookingService(
            BookingRepository bookingRepository,
            FlightClient flightClient
    ) {
        this.bookingRepository = bookingRepository;
        this.flightClient = flightClient;
    }

    public BookingResponse createBooking(
            Long userId,
            BookingRequest request
    ) {

        FlightResponse flight;

        try {
            flight = flightClient.getFlightById(request.getFlightId());

        } catch (FeignException.NotFound exception) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "The selected flight does not exist"
            );

        } catch (FeignException exception) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Flight Service is currently unavailable"
            );
        }

        if (flight.getAvailableSeats() < request.getPassengerCount()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Not enough available seats for this booking"
            );
        }

        BigDecimal totalPrice = flight.getPrice()
                .multiply(BigDecimal.valueOf(request.getPassengerCount()));

        Booking booking = new Booking();

        booking.setBookingReference(
                "AET-" + UUID.randomUUID()
                        .toString()
                        .replace("-", "")
                        .substring(0, 8)
                        .toUpperCase()
        );

        booking.setUserId(userId);
        booking.setFlightId(flight.getId());
        booking.setPassengerCount(request.getPassengerCount());
        booking.setTotalPrice(totalPrice);
        booking.setStatus("PENDING");

        Booking savedBooking = bookingRepository.save(booking);

        return mapToResponse(savedBooking);
    }

    public List<BookingResponse> getMyBookings(Long userId) {

        return bookingRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public BookingResponse getBookingById(Long userId, Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found"
                ));

        if (!booking.getUserId().equals(userId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Booking not found"
            );
        }

        return mapToResponse(booking);
    }

    public BookingResponse confirmBooking(Long userId, Long bookingId) {

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Booking not found"
                ));

        if (!booking.getUserId().equals(userId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Booking not found"
            );
        }

        if (!"PENDING".equalsIgnoreCase(booking.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Only pending bookings can be confirmed"
            );
        }

        booking.setStatus("CONFIRMED");

        Booking updatedBooking = bookingRepository.save(booking);

        return mapToResponse(updatedBooking);
    }

    private BookingResponse mapToResponse(Booking booking) {

        return new BookingResponse(
                booking.getId(),
                booking.getBookingReference(),
                booking.getUserId(),
                booking.getFlightId(),
                booking.getPassengerCount(),
                booking.getTotalPrice(),
                booking.getStatus(),
                booking.getCreatedAt(),
                booking.getUpdatedAt()
        );
    }
}
