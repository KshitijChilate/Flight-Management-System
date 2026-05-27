package com.example.flight_service.test;



import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import com.example.flight_service.entity.Flight;
import com.example.flight_service.repository.*;

import static org.mockito.Mockito.*;

public class TestFlightRepository {

    @Mock
    private FlightRepository repo;

    @Test
    public void testFindById() {

        Flight flight = new Flight(
                123456,
                "Air India",
                "Nagpur",
                "Delhi",
                5000
        );

        when(repo.findById(123456))
                .thenReturn(Optional.of(flight));

        Optional<Flight> result =
                repo.findById(123456);

        assertEquals(
                "Air India",
                result.get().getCarrier()
        );
    }
}