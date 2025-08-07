import React, { useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import html2pdf from 'html2pdf.js';
import { useRef } from 'react';

function App() {
  const [formData, setFormData] = useState({
    destination: "",
    number_of_days: 1,
    travel_type: "",
    has_infant: false,
    number_of_people: 1,
    budget: "",
    start_date: ""
  });

  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [exportButton, showExportButton] = useState(true);

  const handleChange = (e) => {
    showExportButton(true)
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const itineraryRef = useRef();

  const handleExportPDF = () => {
    showExportButton(false);
    const element = itineraryRef.current;
    const opt = {
      margin: 0.5,
      filename: 'my-itinerary.pdf',
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      debugger;
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/itinerary`, formData);
      setResponse(res.data);
    } catch (error) {
      console.error("Error generating itinerary:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Travel Itinerary Generator</h2>
      <form onSubmit={handleSubmit} className="bg-light p-4 rounded shadow-sm">
        <div className="mb-3">
          <label className="form-label">Destination</label>
          <input
            type="text"
            className="form-control"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Number of Days</label>
          <input
            type="number"
            className="form-control"
            name="number_of_days"
            min="1"
            value={formData.number_of_days}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Travel Type</label>
          <select
            className="form-select"
            name="travel_type"
            value={formData.travel_type}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="honeymoon">Honeymoon</option>
            <option value="family">Family</option>
            <option value="solo">Solo</option>
            <option value="friends">Friends</option>
          </select>
        </div>

        <div className="mb-3 form-check">
          <input
            type="checkbox"
            className="form-check-input"
            name="has_infant"
            checked={formData.has_infant}
            onChange={handleChange}
          />
          <label className="form-check-label">Traveling with Infant</label>
        </div>

        <div className="mb-3">
          <label className="form-label">Number of People</label>
          <input
            type="number"
            className="form-control"
            name="number_of_people"
            min="1"
            value={formData.number_of_people}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Budget</label>
          <select
            className="form-select"
            name="budget"
            value={formData.budget}
            onChange={handleChange}
            required
          >
            <option value="">Select</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="form-label">Start Date</label>
          <input
            type="date"
            className="form-control"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? "Generating..." : "Generate Itinerary"}
        </button>
      </form>
      {/* {response ?
    <button onClick={handleExportPDF} type="submit" className="btn btn-success w-100">
          {"Export as PDF"}
        </button> : null  
    } */}
      
      <div id="itinerary-pdf" ref={itineraryRef}>
        {response && (
          <div className="mt-5">
            <div className="row">
            <h3 className="mb-4 col-md-8">Your Itinerary for {response.destination}</h3>
            {exportButton ?<div className="col-md-2"><button onClick={handleExportPDF} type="submit" className="btn btn-success w-100">
          Export as PDF
        </button> </div> : null}
        </div>
            <div className="mb-4">
              <h5>Estimated Cost: ₹{response.cost_estimate.estimated_total_cost}</h5>
              <ul className="list-group">
                <li className="list-group-item">Hotel: ₹{response.cost_estimate.breakdown.hotel}</li>
                <li className="list-group-item">Meals: ₹{response.cost_estimate.breakdown.meals}</li>
                <li className="list-group-item">Transport: ₹{response.cost_estimate.breakdown.transport}</li>
              </ul>
            </div>

            {response.itinerary?.map((day, index) => (
              <div key={index} className="card mb-3">
                <div className="card-body">
                  <h5 className="card-title">Day {day.day}</h5>
                  <p><strong>Weather:</strong> {day.weather.summary}, {day.weather.temperature}</p>
                  <p><strong>Travel Info:</strong> {day.travel_info}</p>

                  <h6>Meals</h6>
                  <ul>
                    <li><strong>Breakfast:</strong> {day.meals.breakfast}</li>
                    <li><strong>Lunch:</strong> {day.meals.lunch}</li>
                    <li><strong>Dinner:</strong> {day.meals.dinner}</li>
                  </ul>

                  <h6>Places to Visit</h6>
                  {day.places.map((place, i) => (
                    <div key={i} className="mb-2">
                      <strong>{place.title}</strong>
                      <p className="mb-1">{place.description}</p>
                      <a href={place.map_url} target="_blank" rel="noopener noreferrer">
                        View on Map
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="mt-4">
              <h5>Recommended Hotels</h5>
              {response.recommended_hotels.map((hotel, i) => (
                <div key={i} className="card mb-3">
                  <div className="card-body">
                    <h6 className="card-title">{hotel.name}</h6>
                    <p><strong>Location:</strong> {hotel.location}</p>
                    <p>{hotel.description}</p>
                    <a href={hotel.map_url} target="_blank" rel="noopener noreferrer">
                      View on Map
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
