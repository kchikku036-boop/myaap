import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <section className="home">
      <div className="home-container">

        <div className="home-text">
          <h1>Blood Donation Finder</h1>
          <p className="home-tagline">Donate Blood, Save Life ❤️</p>
          <p className="home-desc">
            Find nearby blood donors and blood banks quickly during emergencies.
          </p>

          <div className="home-buttons">
            <a href="/find-blood" className="btn">Find Blood</a>
            <a href="/become-donor" className="btn outline">Become a Donor</a>
          </div>
        </div>

        
        <div className="home-image">
          <img src="/images/home.png" alt="Blood Donation" />
        </div>

      </div>
    </section>
  );
};

export default Home;
