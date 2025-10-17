import React, { useState, useEffect } from "react";
import "./App.css";
import PlacementForm from "./components/PlacementForm";
import PlacementList from "./components/PlacementList";

const App = () => {
  const [placements, setPlacements] = useState([]);
  const [editingPlacement, setEditingPlacement] = useState(null);

  useEffect(() => {
    fetchPlacements();
  }, []);

  // Fetch all placements from backend
  const fetchPlacements = async () => {
    try {
      const response = await fetch("http://localhost:8080/placements/list");
      const data = await response.json();
      console.log("Fetched Placements:", data);
      setPlacements(data);
    } catch (error) {
      console.error("Error fetching placements:", error);
    }
  };

  return (
    <div className="App">
      <h1>Placement Management System</h1>
      <PlacementForm
        fetchPlacements={fetchPlacements}
        editingPlacement={editingPlacement}
        setEditingPlacement={setEditingPlacement}
      />
      <PlacementList
        placements={placements}
        fetchPlacements={fetchPlacements}
        setEditingPlacement={setEditingPlacement}
      />
    </div>
  );
};

export default App;
