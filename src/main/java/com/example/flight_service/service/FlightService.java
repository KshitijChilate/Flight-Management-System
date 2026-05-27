package com.example.flight_service.service;



import com.example.flight_service.entity.Flight;

import java.util.List;

public interface FlightService {

    Flight save(Flight flight);

    List<Flight> getAllFlights();

    Flight getByCode(int code);

    List<Flight> getByCarrier(String carrier);

    List<Flight> getByRoute(
            String source,
            String destination
    );

    List<Flight> getByPriceRange(
            double min,
            double max
    );

    void deleteFlight(int code);
}