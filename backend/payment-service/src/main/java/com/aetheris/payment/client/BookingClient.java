
package com.aetheris.payment.client;

import com.aetheris.payment.config.FeignConfig;
import com.aetheris.payment.dto.BookingResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(
        name = "booking-service",
        configuration = FeignConfig.class
)
public interface BookingClient {

    @GetMapping("/api/bookings/{id}")
    BookingResponse getBookingById(@PathVariable("id") Long id);
    @PostMapping("/api/bookings/{id}/confirm")
    BookingResponse confirmBooking(@PathVariable("id") Long id);
}
