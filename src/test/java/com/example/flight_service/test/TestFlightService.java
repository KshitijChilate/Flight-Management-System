package com.example.flight_service.test;



import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.Arrays;

import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import com.example.flight_service.entity.Flight;
import com.example.flight_service.repository.FlightRepository;
import com.example.flight_service.service.FlightServiceImpl;

import static org.mockito.Mockito.*;

public class TestFlightService {

    @Mock
    private FlightRepository repo;

    @InjectMocks
    private FlightServiceImpl service;

    @Test
    public void testSaveFlight() {

        Flight flight = new Flight(
                123456,
                "Air India",
                "Nagpur",
                "Delhi",
                5000
        );

        when(repo.save(flight))
                .thenReturn(flight);

        Flight saved =
                service.save(flight);

        assertEquals(
                123456,
                saved.getCode()
        );
    }

    @Test
    public void testGetAllFlights() {

        when(repo.findAll()).thenReturn(
                Arrays.asList(
                        new Flight(),
                        new Flight()
                )
        );

        assertEquals(
                2,
                service.getAllFlights().size()
        );
    }
}
