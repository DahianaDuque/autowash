import React from "react";
import "./Home.css";

import logo from "../assets/logo.png";
import bronce from "../assets/bronce.png";
import plata from "../assets/plata.png";
import oro from "../assets/oro.png";

const Home = () => {
  return (
    <div className="home-container">

      <header className="header">
        <img src={logo} alt="AutoWash Logo" className="logo" />
      </header>

      <div className="promo-card">
        <h3>LAVADO DE AUTOS</h3>
        <h1>20% DESCUENTO</h1>
      </div>

      <div className="plans-section">

        {/* PLAN BRONCE */}
        <div className="plan-card">
          <img src={bronce} alt="Bronce" className="car-img" />
          <h2>PLAN BRONCE</h2>
          <ul>
            <li>Lavado exterior con productos biodegradables</li>
            <li>Secado manual con microfibra</li>
            <li>Limpieza de vidrios</li>
          </ul>
          <p className="price">$53.000</p>
        </div>

        {/* PLAN PLATA */}
        <div className="plan-card">
          <img src={plata} alt="Plata" className="car-img" />
          <h2>PLAN PLATA</h2>
          <ul>
            <li>Incluye todo lo del plan Bronce</li>
            <li>Limpieza de llantas y guardabarros</li>
            <li>Cera ecológica</li>
          </ul>
          <p className="price">$83.000</p>
        </div>

        {/* PLAN ORO */}
        <div className="plan-card">
          <img src={oro} alt="Oro" className="car-img" />
          <h2>PLAN ORO</h2>
          <ul>
            <li>Incluye todo el plan Plata</li>
            <li>Lavado de motor al vapor</li>
          </ul>
          <p className="price">$99.000</p>
        </div>

      </div>
    </div>
  );
};

export default Home;