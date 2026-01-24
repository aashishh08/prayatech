import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CruiseHome.css';
import smartInventoryImg from '../../assets/smart_inventory.jpg';
import tripPlanImg from '../../assets/trip_plan.jpg';
import cruiseLogo from '../../assets/cruise_logo.png';

const CruiseHome = () => {
    const navigate = useNavigate();

    return (
        <div className="cruise-home-container">
            <div className="hero-content">
                <img src={cruiseLogo} alt="Cruise America" className="main-logo" />
                <p className="subtitle">Your adventure starts here.</p>
                <p className="subtitle">Interactive AI Powered Tools for Travel and Sales Agents</p>

                <div className="options-grid">
                    {/* Option 1: Sales Inventory */}
                    <div className="option-card" onClick={() => navigate('/cruise-america')}>
                        <div className="card-image sales-bg" style={{ backgroundImage: `url(${smartInventoryImg})` }}></div>
                        <div className="card-content">
                            <h2>Smart Inventory Assistant</h2>
                            <p> Turn every agent into an expert. Use our AI-powered tool to explore the Cruise America fleet, answer client questions instantly, and close deals faster.</p>
                            <span className="action-btn">View Vehicles &rarr;</span>
                        </div>
                    </div>

                    {/* Option 2: Trip Planner */}
                    <div className="option-card" onClick={() => navigate('/rv-trip-planner')}>
                        <div className="card-image planner-bg" style={{ backgroundImage: `url(${tripPlanImg})` }}></div>
                        <div className="card-content">
                            <h2>Plan Your Trip</h2>
                            <p>Let AI design your perfect RV road trip itinerary in seconds.</p>
                            <span className="action-btn">Start Planning &rarr;</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CruiseHome;
