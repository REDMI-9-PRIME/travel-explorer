import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Explore the World</h1>

        <p>
          Discover breathtaking destinations, hidden gems, and unforgettable
          adventures across the globe. Whether you're planning a relaxing beach
          vacation, a mountain trek, or a cultural city tour, Travel Explorer
          helps you find the perfect destination for your next journey.
        </p>

        <button className="explore-btn">Explore Now</button>
      </div>

      <div className="home-image">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          alt="Travel Destination"
        />
      </div>
    </div>
  );
}

export default Home;

