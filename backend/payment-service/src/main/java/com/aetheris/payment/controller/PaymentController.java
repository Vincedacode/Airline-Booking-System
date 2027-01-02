package com.aetheris.payment.controller;

import com.aetheris.payment.dto.PaymentRequest;
import com.aetheris.payment.dto.PaymentResponse;
import com.aetheris.payment.service.PaymentService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public PaymentResponse processPayment(
            @Valid @RequestBody PaymentRequest request,
            Authentication authentication
    ) {

        Long userId = (Long) authentication.getPrincipal();

        return paymentService.processPayment(userId, request);
    }

    @GetMapping("/me")
    public List<PaymentResponse> getMyPayments(
            Authentication authentication
    ) {

        Long userId = (Long) authentication.getPrincipal();

        return paymentService.getMyPayments(userId);
    }
}