import React, { useState, useEffect } from "react";
import "./PlacementList.css";

const PlacementList = ({ setEditingPlacement }) => {
  const [placements, setPlacements] = useState([]);

  const fetchPlacements = async () => {
    try {
      const response = await fetch("http://localhost:8080/placements/list");
      const data = await response.json();
      setPlacements(data);
    } catch (error) {
      console.error("Error fetching placements:", error);
    }
  };

  useEffect(() => {
    fetchPlacements();
  }, []);

  const deletePlacement = async (id) => {
    try {
      await fetch(`http://localhost:8080/placements/${id}`, { method: "DELETE" });
      fetchPlacements();
    } catch (error) {
      console.error("Error deleting placement:", error);
    }
  };

  return (
    <div className="placement-list-container">
      <h2>Placement Records</h2>
      {placements.length === 0 ? (
        <p className="no-data">No placement records found.</p>
      ) : (
        <div className="placement-grid">
          {placements.map((placement) => (
            <div key={placement.id} className="placement-card">
              <div className="placement-details">
                <h3>{placement.companyName}</h3>
                <p><strong>Role:</strong> {placement.jobRole}</p>
                <p><strong>Package:</strong> {placement.packageOffered} LPA</p>
                <p><strong>Date:</strong> {placement.placementDate}</p>
                <p><strong>Location:</strong> {placement.location}</p>
              </div>
              <div className="card-buttons">
                <button
                  className="edit-btn"
                  onClick={() => setEditingPlacement(placement)}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deletePlacement(placement.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlacementList;
