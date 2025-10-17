import React, { useState, useEffect } from "react";
import "./PlacementForm.css"; // optional CSS file for styling

const PlacementForm = ({
  fetchPlacements,
  editingPlacement,
  setEditingPlacement,
}) => {
  const [id, setId] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [packageOffered, setPackageOffered] = useState("");
  const [placementDate, setPlacementDate] = useState("");
  const [location, setLocation] = useState("");

  // Load data for editing or reset form
  useEffect(() => {
    if (editingPlacement) {
      setId(editingPlacement.id);
      setCompanyName(editingPlacement.companyName);
      setJobRole(editingPlacement.jobRole);
      setPackageOffered(editingPlacement.packageOffered);
      setPlacementDate(editingPlacement.placementDate);
      setLocation(editingPlacement.location);
    } else {
      setId("");
      setCompanyName("");
      setJobRole("");
      setPackageOffered("");
      setPlacementDate("");
      setLocation("");
    }
  }, [editingPlacement]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const placement = {
      companyName,
      jobRole,
      packageOffered,
      placementDate,
      location,
    };

    try {
      if (editingPlacement) {
        // Update existing placement
        await fetch(`http://localhost:8080/placements/${id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(placement),
        });
      } else {
        // Create new placement
        await fetch("http://localhost:8080/placements/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(placement),
        });
      }

      fetchPlacements();
      setEditingPlacement(null);

      // Reset form
      setId("");
      setCompanyName("");
      setJobRole("");
      setPackageOffered("");
      setPlacementDate("");
      setLocation("");
    } catch (error) {
      console.error("Error saving placement:", error);
    }
  };

  return (
    <div className="form-container">
      <h2>{editingPlacement ? "Edit Placement" : "Add Placement"}</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="Company Name"
          required
        />
        <input
          type="text"
          value={jobRole}
          onChange={(e) => setJobRole(e.target.value)}
          placeholder="Job Role"
          required
        />
        <input
          type="number"
          value={packageOffered}
          onChange={(e) => setPackageOffered(e.target.value)}
          placeholder="Package Offered (in LPA)"
          required
        />
        <input
          type="date"
          value={placementDate}
          onChange={(e) => setPlacementDate(e.target.value)}
          placeholder="Placement Date"
          required
        />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location"
          required
        />
        <button type="submit">
          {editingPlacement ? "Update Placement" : "Add Placement"}
        </button>
      </form>
    </div>
  );
};

export default PlacementForm;
