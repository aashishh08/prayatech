import React, { useState } from 'react';
import axios from 'axios';
import { CONFIG } from '../../config/config';
import './RVTripPlanner.css';
import cruiseLogo from '../../assets/cruise_logo.png';

const RVTripPlanner = () => {
    const [formData, setFormData] = useState({
        destination: '',
        days: 3,
        tripType: 'leisure',
        travelers: 2,
    });

    const [loading, setLoading] = useState(false);
    const [tripResult, setTripResult] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [showContactModal, setShowContactModal] = useState(false);
    const [contactForm, setContactForm] = useState({ name: '', email: '' });
    const [contactSubmitted, setContactSubmitted] = useState(false);

    const handleContactSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => {
            setContactSubmitted(true);
        }, 1500);
    };

    const closeContactModal = () => {
        setShowContactModal(false);
        setContactSubmitted(false);
        setContactForm({ name: '', email: '' });
    };

    const tripTypes = [
        { value: 'leisure', label: '🌴 Leisure', icon: '🌴' },
        { value: 'adventure', label: '🏔️ Adventure', icon: '🏔️' },
        { value: 'family', label: '👨‍👩‍👧‍👦 Family', icon: '👨‍👩‍👧‍👦' },
        { value: 'romantic', label: '💑 Romantic', icon: '💑' },
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        setErrorMessage(''); // Clear error when user types
    };

    const handleTripTypeSelect = (type) => {
        setFormData((prev) => ({
            ...prev,
            tripType: type,
        }));
    };

    const handleGenerateTrip = async () => {
        if (!formData.destination || !formData.days) {
            setErrorMessage('Please enter destination and number of days');
            return;
        }

        setLoading(true);
        setTripResult(null);
        setErrorMessage('');

        try {
            const response = await axios.post(`${CONFIG.BACKEND_URL}/cruise/generate-trip`, formData);
            const responseData = response.data;

            if (responseData.data?.isRefusal) {
                setErrorMessage(responseData.message);
            } else {
                setTripResult(responseData.data);
            }
        } catch (error) {
            console.error('Error generating trip:', error);
            const msg = error.response?.data?.message || 'Failed to generate trip. Please try again.';
            setErrorMessage(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleStartOver = () => {
        setTripResult(null);
        setFormData({
            destination: '',
            days: 3,
            tripType: 'leisure',
            travelers: 2,
        });
    };

    return (
        <div className="rv-trip-planner">
            {!tripResult ? (
                /* Planning Form */
                <div className="planner-form-container">
                    <div className="planner-header">
                        <img src={cruiseLogo} alt="Cruise America" className="planner-logo" />
                        <h1>Plan Your RV Adventure</h1>
                        <p>Tell us about your dream road trip, and we'll create a custom itinerary with the perfect RV</p>
                        <a href="/cruise-america" className="browse-rvs-link">
                            ← Browse All RVs
                        </a>
                    </div>

                    <div className="planner-form">
                        {errorMessage && (
                            <div className="error-message-banner">
                                ⚠️ {errorMessage}
                            </div>
                        )}

                        {/* Destination */}
                        <div className="form-group">
                            <label>📍 Where do you want to go?</label>
                            <input
                                type="text"
                                name="destination"
                                value={formData.destination}
                                onChange={handleInputChange}
                                placeholder="e.g., Yellowstone National Park, California Coast..."
                                className="form-input destination-input"
                            />
                        </div>

                        {/* Days */}
                        <div className="form-group">
                            <label>📅 How many days?</label>
                            <div className="days-selector">
                                {[3, 4, 5, 7, 10].map((day) => (
                                    <button
                                        key={day}
                                        className={`day-btn ${formData.days === day ? 'active' : ''}`}
                                        onClick={() => setFormData((prev) => ({ ...prev, days: day }))}
                                    >
                                        {day} {day === 1 ? 'Day' : 'Days'}
                                    </button>
                                ))}
                                <input
                                    type="number"
                                    name="days"
                                    value={formData.days}
                                    onChange={handleInputChange}
                                    min="1"
                                    max="30"
                                    className="custom-days-input"
                                    placeholder="Custom"
                                />
                            </div>
                        </div>

                        {/* Trip Type */}
                        <div className="form-group">
                            <label>🎯 What type of trip?</label>
                            <div className="trip-type-grid">
                                {tripTypes.map((type) => (
                                    <button
                                        key={type.value}
                                        className={`trip-type-card ${formData.tripType === type.value ? 'active' : ''}`}
                                        onClick={() => handleTripTypeSelect(type.value)}
                                    >
                                        <span className="trip-icon">{type.icon}</span>
                                        <span className="trip-label">{type.label.replace(/^.+ /, '')}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Travelers */}
                        <div className="form-group">
                            <label>👥 Number of travelers</label>
                            <div className="travelers-selector">
                                {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                                    <button
                                        key={num}
                                        className={`traveler-btn ${formData.travelers === num ? 'active' : ''}`}
                                        onClick={() => setFormData((prev) => ({ ...prev, travelers: num }))}
                                    >
                                        {num}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Generate Button */}
                        <button
                            className="generate-btn"
                            onClick={handleGenerateTrip}
                            disabled={loading || !formData.destination}
                        >
                            {loading ? (
                                <>
                                    <span className="spinner"></span>
                                    Generating Your Adventure...
                                </>
                            ) : (
                                <>
                                    ✨ Generate My RV Trip
                                </>
                            )}
                        </button>
                    </div>
                </div>
            ) : (
                /* Trip Result */
                <div className="trip-result-container">
                    {/* Header with Trip Info */}
                    <div className="result-header">
                        <button className="back-btn" onClick={handleStartOver}>
                            ← Plan Another Trip
                        </button>
                        <h1>{tripResult.tripInfo.title}</h1>
                        <p className="trip-description">{tripResult.tripInfo.description}</p>
                        <div className="trip-meta">
                            <span>📍 {tripResult.tripDetails.destination}</span>
                            <span>📅 {tripResult.tripDetails.days} Days</span>
                            <span>👥 {tripResult.tripDetails.travelers} Travelers</span>
                            <span>🎯 {tripResult.tripDetails.tripType}</span>
                        </div>
                    </div>

                    {/* Recommended RV Card */}
                    <div className="recommended-rv-section">
                        <h2>🚐 Your Perfect RV</h2>
                        <div className="recommended-rv-card">
                            <div className="rv-image-large">
                                <img
                                    src={tripResult.recommendedRV.image || 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600'}
                                    alt={tripResult.recommendedRV.title}
                                />
                                <div className="rv-badge">Recommended</div>
                            </div>
                            <div className="rv-info-large">
                                <h3>{tripResult.recommendedRV.title}</h3>
                                <div className="rv-price-large">{tripResult.recommendedRV.price}</div>
                                <div className="rv-location-large">
                                    📍 Available in {tripResult.recommendedRV.location}
                                </div>
                                <div className="rv-specs-large">{tripResult.recommendedRV.details}</div>
                                <div className="recommendation-reason">
                                    <strong>Why this RV?</strong>
                                    <p>{tripResult.recommendedRV.recommendationReason}</p>
                                </div>
                                <button className="contact-btn" onClick={() => setShowContactModal(true)}>Contact Sales</button>
                            </div>
                        </div>
                    </div>

                    {/* Itinerary */}
                    <div className="itinerary-section">
                        <h2>📋 Your Day-by-Day Itinerary</h2>
                        <div
                            className="itinerary-content"
                            dangerouslySetInnerHTML={{ __html: tripResult.itinerary }}
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="result-actions">
                        <button className="action-btn primary" onClick={() => window.print()}>
                            🖨️ Print Itinerary
                        </button>
                        <button className="action-btn secondary" onClick={handleStartOver}>
                            🔄 Plan Another Trip
                        </button>
                    </div>
                </div>
            )}
            {/* Contact Modal */}
            {showContactModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <button className="close-modal" onClick={closeContactModal}>✕</button>

                        {!contactSubmitted ? (
                            <>
                                <div className="modal-header">
                                    <h2>Contact Sales</h2>
                                    <p>Fill out your details and we'll get back to you regarding this RV.</p>
                                </div>
                                <form className="contact-form" onSubmit={handleContactSubmit}>
                                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                                        <label>Full Name</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            required
                                            value={contactForm.name}
                                            onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                                        <label>Email Address</label>
                                        <input
                                            type="email"
                                            className="form-input"
                                            required
                                            value={contactForm.email}
                                            onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    <button type="submit" className="submit-btn" disabled={!contactForm.name || !contactForm.email}>Send Inquiry</button>
                                </form>
                            </>
                        ) : (
                            <div className="success-message">
                                <span className="success-icon">✅</span>
                                <h3>Thank You!</h3>
                                <p>We have received your inquiry and will reach out soon.</p>
                                <button className="submit-btn" onClick={closeContactModal} style={{ marginTop: '2rem' }}>Close</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default RVTripPlanner;
