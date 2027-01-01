
package com.aetheris.passenger.repository;

import com.aetheris.passenger.entity.Passenger;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface PassengerRepository extends JpaRepository<Passenger, Long> {

    Optional<Passenger> findByUserId(Long userId);

    boolean existsByUserId(Long userId);

    boolean existsByPassportNumber(String passportNumber);
}
