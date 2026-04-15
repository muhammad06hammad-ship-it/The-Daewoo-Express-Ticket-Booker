import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {

  const [name, setName] = useState("");
  const [destination, setDestination] = useState("Lahore");
  const [vipMeal, setVipMeal] = useState(false);

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">🚌 Daewoo Express Booking</h2>

      {/* FORM */}
      <div className="card p-4 shadow">

        {/* Name */}
        <div className="mb-3">
          <label className="form-label">Passenger Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
        </div>

        {/* Destination */}
        <div className="mb-3">
          <label className="form-label">Destination</label>
          <select
            className="form-select"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          >
            <option>Lahore</option>
            <option>Karachi</option>
            <option>Islamabad</option>
          </select>
        </div>

        {/* Checkbox */}
        <div className="form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            checked={vipMeal}
            onChange={(e) => setVipMeal(e.target.checked)}
          />
          <label className="form-check-label">
            Need VIP Meal 🍱
          </label>
        </div>

        {/* Button */}
        <button
          className="btn btn-primary"
          disabled={name.trim() === ""}
        >
          Confirm Booking
        </button>

      </div>

      {/* LIVE TICKET */}
      <div className="card mt-4 p-4 bg-light">

        <h4>🎫 Live Ticket Preview</h4>
        <hr />

        <p><b>Name:</b> {name || "Not Entered"}</p>
        <p><b>Destination:</b> {destination}</p>
        <p><b>VIP Meal:</b> {vipMeal ? "Yes 🍱" : "No ❌"}</p>

        <hr />
        <h5 className="text-success">Daewoo Express Ticket</h5>

      </div>

    </div>
  );
}

export default App;