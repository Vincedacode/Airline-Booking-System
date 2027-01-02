package com.aetheris.payment.service;

import com.aetheris.payment.client.BookingClient;
import com.aetheris.payment.dto.BookingResponse;
import com.aetheris.payment.dto.PaymentRequest;
import com.aetheris.payment.dto.PaymentResponse;
import com.aetheris.payment.entity.Payment;
import com.aetheris.payment.repository.PaymentRepository;

import feign.FeignException;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;
    private final BookingClient bookingClient;

    public PaymentService(
            PaymentRepository paymentRepository,
            BookingClient bookingClient
    ) {
        this.paymentRepository = paymentRepository;
        this.bookingClient = bookingClient;
    }

    @Transactional
    public PaymentResponse processPayment(
            Long userId,
            PaymentRequest request
    ) {

        BookingResponse booking;

        try {
            booking = bookingClient.getBookingById(request.getBookingId());

        } catch (FeignException.NotFound exception) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Booking not found"
            );

        } catch (FeignException exception) {
            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Booking Service is currently unavailable"
            );
        }

        if (!booking.getUserId().equals(userId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Booking not found"
            );
        }

        if (!"PENDING".equalsIgnoreCase(booking.getStatus())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This booking is not available for payment"
            );
        }

        String paymentMethod = request.getPaymentMethod().toUpperCase();

        if (!paymentMethod.equals("CARD")
                && !paymentMethod.equals("BANK_TRANSFER")) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Unsupported payment method"
            );
        }

        List<Payment> existingPayments =
                paymentRepository.findByBookingId(booking.getId());

        if (!existingPayments.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "A payment has already been initiated for this booking"
            );
        }

        Payment payment = new Payment();

        payment.setPaymentReference(
                "PAY-" + UUID.randomUUID()
                        .toString()
                        .replace("-", "")
                        .substring(0, 10)
                        .toUpperCase()
        );

        payment.setBookingId(booking.getId());
        payment.setUserId(userId);
        payment.setAmount(booking.getTotalPrice());
        payment.setPaymentMethod(paymentMethod);

        // Demo only: no real money is charged.
        payment.setStatus("SUCCESSFUL");

        payment.setTransactionReference(
                "SIM-" + UUID.randomUUID()
        );

        Payment savedPayment = paymentRepository.save(payment);

        try {
            bookingClient.confirmBooking(booking.getId());

        } catch (FeignException exception) {
            exception.printStackTrace();

            throw new ResponseStatusException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "Payment was recorded, but booking confirmation failed"
            );
        }

        return mapToResponse(savedPayment);
    }

    public List<PaymentResponse> getMyPayments(Long userId) {

        return paymentRepository.findByUserId(userId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private PaymentResponse mapToResponse(Payment payment) {

        PaymentResponse response = new PaymentResponse();

        response.setId(payment.getId());
        response.setPaymentReference(payment.getPaymentReference());
        response.setBookingId(payment.getBookingId());
        response.setUserId(payment.getUserId());
        response.setAmount(payment.getAmount());
        response.setPaymentMethod(payment.getPaymentMethod());
        response.setStatus(payment.getStatus());
        response.setTransactionReference(payment.getTransactionReference());
        response.setCreatedAt(payment.getCreatedAt());
        response.setUpdatedAt(payment.getUpdatedAt());

        return response;
    }
}