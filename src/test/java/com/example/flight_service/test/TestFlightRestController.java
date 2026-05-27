package com.example.flight_service.test;



import static org.junit.jupiter.api.Assertions.assertEquals;

import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;

import com.example.flight_service.controller.FlightController;
import com.example.flight_service.entity.Flight;
import com.example.flight_service.service.FlightService;

import static org.mockito.Mockito.*;

public class TestFlightRestController {

    @Mock
    private FlightService service;

    @InjectMocks
    private FlightController controller;

    @Test
    public void testSaveFlight() {

        Flight flight = new Flight(
                123456,
                "Air India",
                "Nagpur",
                "Delhi",
                5000
        );

        when(service.save(flight))
                .thenReturn(flight);

        Flight result =
                controller.save(flight);

        assertEquals(
                123456,
                result.getCode()
        );
    }
}
