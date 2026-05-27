import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:8080/flights';

export default function App() {
  // App States
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [backendConnected, setBackendConnected] = useState('checking'); // 'checking' | 'connected' | 'offline'

  // New Flight Form State
  const [form, setForm] = useState({
    code: '',
    carrier: '',
    source: '',
    destination: '',
    cost: ''
  });

  // Filter States
  const [filters, setFilters] = useState({
    carrier: '',
    source: '',
    destination: '',
    minPrice: '',
    maxPrice: ''
  });

  // Fetch all flights on component mount
  useEffect(() => {
    fetchFlights();
  }, []);

  // Show status alerts for a limited time
  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => setSuccess(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  // API Call: Get All Flights
  const fetchFlights = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch flights from the database.');
      }
      const data = await response.json();
      setFlights(data);
      setBackendConnected('connected');
      setError(null);
    } catch (err) {
      console.error(err);
      setBackendConnected('offline');
      setError('Cannot connect to the Flight API server. Please ensure Eclipse is running the Spring Boot backend on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  // API Call: Add New Flight
  const handleAddFlight = async (e) => {
    e.preventDefault();
    
    // Simple Validation
    if (!form.code || !form.carrier || !form.source || !form.destination || !form.cost) {
      setError('Please fill in all fields.');
      return;
    }

    const newFlight = {
      code: parseInt(form.code),
      carrier: form.carrier.trim(),
      source: form.source.toUpperCase().trim(),
      destination: form.destination.toUpperCase().trim(),
      cost: parseFloat(form.cost)
    };

    if (isNaN(newFlight.code) || isNaN(newFlight.cost)) {
      setError('Flight Code and Flight Cost must be valid numbers.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newFlight),
      });

      if (!response.ok) {
        throw new Error('Flight code already exists or backend validation failed.');
      }

      await response.json();
      setSuccess('Flight registered successfully!');
      
      // Reset Form State
      setForm({ code: '', carrier: '', source: '', destination: '', cost: '' });
      
      // Refresh Lists
      fetchFlights();
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error occurred while saving the flight details.');
    } finally {
      setLoading(false);
    }
  };

  // API Call: Delete Flight
  const handleDeleteFlight = async (code) => {
    if (!window.confirm(`Are you sure you want to delete Flight ${code}?`)) {
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_BASE_URL}/${code}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Could not delete the flight.');
      }

      setSuccess(`Flight ${code} was deleted successfully.`);
      fetchFlights();
    } catch (err) {
      console.error(err);
      setError(err.message || 'Could not connect to the backend to delete the flight.');
    } finally {
      setLoading(false);
    }
  };

  // Reset Filters
  const clearFilters = () => {
    setFilters({
      carrier: '',
      source: '',
      destination: '',
      minPrice: '',
      maxPrice: ''
    });
  };

  // Client-Side Dynamic Live Filter
  const filteredFlights = flights.filter(flight => {
    const matchCarrier = !filters.carrier || flight.carrier.toLowerCase().includes(filters.carrier.toLowerCase());
    const matchSource = !filters.source || flight.source.toLowerCase().includes(filters.source.toLowerCase());
    const matchDest = !filters.destination || flight.destination.toLowerCase().includes(filters.destination.toLowerCase());
    const matchMin = !filters.minPrice || flight.cost >= parseFloat(filters.minPrice);
    const matchMax = !filters.maxPrice || flight.cost <= parseFloat(filters.maxPrice);

    return matchCarrier && matchSource && matchDest && matchMin && matchMax;
  });

  return (
    <div className="app-container">
      {/* Header bar with system connection badge */}
      <header className="app-header">
        <div className="brand-section">
          <div className="logo-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5c-.5-.5-2.5 0-4 1.5L13.5 8.5 5.3 6.7c-.9-.2-1.8.1-2.4.7l-.3.3c-.4.4-.5 1.1-.1 1.5l5.3 3.3L4.3 16H1.5L0 18l3 1 1 3 2-1.5v-2.8l3.5-3.5 3.3 5.3c.4.4 1.1.3 1.5-.1l.3-.3c.6-.6.9-1.5.7-2.4z"/></svg>
          </div>
          <h1 className="brand-title">AeroDeck</h1>
        </div>

        <div className="status-badge" title="Checks connection with localhost:8080">
          <span className={`status-dot ${backendConnected === 'connected' ? 'connected' : backendConnected === 'offline' ? 'offline' : ''}`}></span>
          {backendConnected === 'checking' && 'Checking Server...'}
          {backendConnected === 'connected' && 'Backend Connected'}
          {backendConnected === 'offline' && 'Backend Offline'}
        </div>
      </header>

      {/* Floating Status Alerts */}
      {success && (
        <div className="alert alert-success">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          {success}
        </div>
      )}
      {error && (
        <div className="alert alert-danger">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          {error}
        </div>
      )}

      {/* Main Dashboard Layout */}
      <main className="dashboard-grid">
        
        {/* Left Side: Create Flight Form */}
        <section className="card">
          <h2 className="card-title">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
            Register Flight
          </h2>

          <form onSubmit={handleAddFlight}>
            <div className="form-group">
              <label className="form-label" htmlFor="code">Flight Code / ID</label>
              <input
                id="code"
                type="number"
                placeholder="e.g. 101"
                className="input-field"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="carrier">Airline Carrier</label>
              <input
                id="carrier"
                type="text"
                placeholder="e.g. Indigo, Air India"
                className="input-field"
                value={form.carrier}
                onChange={(e) => setForm({ ...form, carrier: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="source">Source Airport</label>
              <input
                id="source"
                type="text"
                placeholder="e.g. BOM, DEL"
                className="input-field"
                value={form.source}
                onChange={(e) => setForm({ ...form, source: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="destination">Destination Airport</label>
              <input
                id="destination"
                type="text"
                placeholder="e.g. BLR, MAA"
                className="input-field"
                value={form.destination}
                onChange={(e) => setForm({ ...form, destination: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cost">Ticket Cost ($)</label>
              <input
                id="cost"
                type="number"
                step="0.01"
                placeholder="e.g. 299.50"
                className="input-field"
                value={form.cost}
                onChange={(e) => setForm({ ...form, cost: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" style={{ width: 14, height: 14, margin: 0 }}></span>
                  Processing...
                </>
              ) : (
                'Add Flight Ticket'
              )}
            </button>
          </form>
        </section>

        {/* Right Side: Filters and Flight Grid */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Real-time filters and search board */}
          <div className="filter-panel">
            <div className="filter-grid">
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Carrier</label>
                <input
                  type="text"
                  placeholder="Filter carrier..."
                  className="input-field"
                  value={filters.carrier}
                  onChange={(e) => setFilters({ ...filters, carrier: e.target.value })}
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Source</label>
                <input
                  type="text"
                  placeholder="Filter origin..."
                  className="input-field"
                  value={filters.source}
                  onChange={(e) => setFilters({ ...filters, source: e.target.value })}
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Destination</label>
                <input
                  type="text"
                  placeholder="Filter dest..."
                  className="input-field"
                  value={filters.destination}
                  onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Min Price ($)</label>
                <input
                  type="number"
                  placeholder="Min"
                  className="input-field"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Max Price ($)</label>
                <input
                  type="number"
                  placeholder="Max"
                  className="input-field"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                />
              </div>
            </div>
            {(filters.carrier || filters.source || filters.destination || filters.minPrice || filters.maxPrice) && (
              <div className="clear-btn-container">
                <button onClick={clearFilters} className="btn btn-outline">
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          {/* Flights Tickets Container */}
          <div>
            <div className="list-section-header">
              <h2 className="section-title">Available Flights</h2>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span className="count-badge">
                  {filteredFlights.length} of {flights.length} Flights
                </span>
                <button 
                  onClick={fetchFlights} 
                  className="btn btn-outline" 
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '28px', width: '28px', padding: 0 }}
                  title="Reload Flights Data"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
                </button>
              </div>
            </div>

            {loading && flights.length === 0 ? (
              <div className="loading-state">
                <div className="spinner"></div>
                <p>Retrieving real-time flight data...</p>
              </div>
            ) : filteredFlights.length === 0 ? (
              <div className="empty-state">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 12, color: 'var(--text-muted)' }}><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
                <p>{flights.length === 0 ? 'No flight records registered yet.' : 'No flights match your search query.'}</p>
              </div>
            ) : (
              <div className="flights-grid">
                {filteredFlights.map((flight) => {
                  const firstLetter = flight.carrier ? flight.carrier.charAt(0).toUpperCase() : 'F';
                  return (
                    <article key={flight.code} className="flight-ticket">
                      {/* Top dashed header ticket styling */}
                      <div className="ticket-header">
                        <div className="carrier-info">
                          <span className="carrier-logo" title={flight.carrier}>{firstLetter}</span>
                          <span className="carrier-name">{flight.carrier}</span>
                        </div>
                        <span className="flight-code">#{flight.code}</span>
                      </div>

                      {/* Flight Route and pricing */}
                      <div className="ticket-body">
                        <div className="route-row">
                          <div className="route-point left">
                            <div className="airport-code">{flight.source}</div>
                            <div className="airport-name">Origin</div>
                          </div>

                          <div className="route-path">
                            <span className="airplane-svg">
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3.5c-.5-.5-2.5 0-4 1.5L13.5 8.5 5.3 6.7c-.9-.2-1.8.1-2.4.7l-.3.3c-.4.4-.5 1.1-.1 1.5l5.3 3.3L4.3 16H1.5L0 18l3 1 1 3 2-1.5v-2.8l3.5-3.5 3.3 5.3c.4.4 1.1.3 1.5-.1l.3-.3c.6-.6.9-1.5.7-2.4z"/></svg>
                            </span>
                            <div className="path-line"></div>
                          </div>

                          <div className="route-point right">
                            <div className="airport-code">{flight.destination}</div>
                            <div className="airport-name">Destination</div>
                          </div>
                        </div>

                        <div className="ticket-footer">
                          <div className="price-section">
                            <span className="price-label">Ticket Fare</span>
                            <span className="price-value">${flight.cost.toFixed(2)}</span>
                          </div>
                          
                          <button
                            onClick={() => handleDeleteFlight(flight.code)}
                            className="delete-btn"
                            title={`Cancel and delete flight ticket ${flight.code}`}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
