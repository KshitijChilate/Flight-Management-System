package com.example.flight_service.controller;



import com.example.flight_service.entity.Flight;
import com.example.flight_service.service.FlightService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/flights")
@CrossOrigin(origins = "*")
public class FlightController {

    @Autowired
    private FlightService service;

    @PostMapping
    public Flight save(
            @RequestBody Flight flight) {

        return service.save(flight);
    }

    @GetMapping
    public List<Flight> getAllFlights() {

        return service.getAllFlights();
    }

    @GetMapping("/{code}")
    public Flight getByCode(
            @PathVariable int code) {

        return service.getByCode(code);
    }

    @GetMapping("/carrier/{carrier}")
    public List<Flight> getByCarrier(
            @PathVariable String carrier) {

        return service.getByCarrier(carrier);
    }

    @GetMapping("/route")
    public List<Flight> getByRoute(
            @RequestParam String source,
            @RequestParam String destination) {

        return service.getByRoute(
                source,
                destination
        );
    }

    @GetMapping("/price")
    public List<Flight> getByPriceRange(
            @RequestParam double min,
            @RequestParam double max) {

        return service.getByPriceRange(
                min,
                max
        );
    }

    @DeleteMapping("/{code}")
    public String deleteFlight(
            @PathVariable int code) {

        service.deleteFlight(code);

        return "Flight Deleted Successfully";
    }
}