
package com.aetheris.payment.repository;

import com.aetheris.payment.entity.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {

    Optional<Payment> findByPaymentReference(String paymentReference);

    List<Payment> findByBookingId(Long bookingId);

    List<Payment> findByUserId(Long userId);
}
