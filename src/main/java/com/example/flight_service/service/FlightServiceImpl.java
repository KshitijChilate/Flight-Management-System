package com.example.flight_service.service;



import com.example.flight_service.entity.Flight;
import com.example.flight_service.repository.FlightRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FlightServiceImpl
        implements FlightService {

    @Autowired
    private FlightRepository repo;

    @Override
    public Flight save(Flight flight) {
        return repo.save(flight);
    }

    @Override
    public List<Flight> getAllFlights() {
        return repo.findAll();
    }

    @Override
    public Flight getByCode(int code) {

        return repo.findById(code)
                .orElse(null);
    }

    @Override
    public List<Flight> getByCarrier(
            String carrier) {

        return repo.findByCarrier(carrier);
    }

    @Override
    public List<Flight> getByRoute(
            String source,
            String destination) {

        return repo.findBySourceAndDestination(
                source,
                destination
        );
    }

    @Override
    public List<Flight> getByPriceRange(
            double min,
            double max) {

        return repo.findByCostBetween(
                min,
                max
        );
    }

    @Override
    public void deleteFlight(int code) {

        repo.deleteById(code);
    }
}