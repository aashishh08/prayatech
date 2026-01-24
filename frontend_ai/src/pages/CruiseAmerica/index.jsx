import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CONFIG } from '../../config/config';
import './CruiseAmerica.css';
import cruiseLogo from '../../assets/cruise_logo.png';

const CruiseAmerica = () => {
    const [inventory, setInventory] = useState([]);
    const [filteredInventory, setFilteredInventory] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [selectedRV, setSelectedRV] = useState(null);
    const [chatMessages, setChatMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [chatLoading, setChatLoading] = useState(false);

    // Fetch inventory on mount
    useEffect(() => {
        fetchInventory();
    }, []);

    // Filter inventory when search changes
    useEffect(() => {
        if (searchQuery.trim() === '') {
            setFilteredInventory(inventory);
        } else {
            const filtered = inventory.filter((rv) => {
                const searchText = `${rv.title} ${rv.location} ${rv.price} ${rv.details}`.toLowerCase();
                return searchText.includes(searchQuery.toLowerCase());
            });
            setFilteredInventory(filtered);
        }
    }, [searchQuery, inventory]);

    const fetchInventory = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${CONFIG.BACKEND_URL}/cruise/inventory`);
            const items = response.data?.data?.items || [];
            setInventory(items);
            setFilteredInventory(items);
        } catch (error) {
            console.error('Error fetching inventory:', error);
            // Set mock data for demo if scraper fails
            setMockData();
        } finally {
            setLoading(false);
        }
    };

    const setMockData = () => {
        const mockData = [
            {
                id: 'rv-1',
                title: '2019 Cruise America C-25',
                year: '2019',
                price: '$45,900',
                location: 'Phoenix, AZ',
                mileage: '45,000',
                image: 'https://images.unsplash.com/photo-1527786356703-4b100091cd2c?w=400',
                details: 'Sleeps 5, Gas, Automatic, 25ft',
            },
            {
                id: 'rv-2',
                title: '2020 Cruise America C-30',
                year: '2020',
                price: '$52,500',
                location: 'Denver, CO',
                mileage: '38,000',
                image: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?w=400',
                details: 'Sleeps 7, Gas, Automatic, 30ft',
            },
            {
                id: 'rv-3',
                title: '2018 Cruise America C-25',
                year: '2018',
                price: '$39,900',
                location: 'Los Angeles, CA',
                mileage: '52,000',
                image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=400',
                details: 'Sleeps 5, Gas, Automatic, 25ft',
            },
        ];
        setInventory(mockData);
        setFilteredInventory(mockData);
    };

    const handleRVClick = (rv) => {
        setSelectedRV(rv);
        setChatMessages([
            {
                role: 'assistant',
                content: `Hi! I'm here to help you with the ${rv.title}. Ask me anything about this RV!`,
            },
        ]);
    };

    const handleChatSend = async () => {
        if (!chatInput.trim() || !selectedRV) return;

        const userMessage = { role: 'user', content: chatInput };
        setChatMessages((prev) => [...prev, userMessage]);
        setChatInput('');
        setChatLoading(true);

        try {
            const response = await axios.post(`${CONFIG.BACKEND_URL}/cruise/chat`, {
                prompt: chatInput,
                rvId: selectedRV.id,
                conversationHistory: chatMessages,
            });

            const aiMessage = {
                role: 'assistant',
                content: response.data?.data?.response || 'Sorry, I could not generate a response.',
            };
            setChatMessages((prev) => [...prev, aiMessage]);
        } catch (error) {
            console.error('Error in chat:', error);
            setChatMessages((prev) => [
                ...prev,
                { role: 'assistant', content: 'Sorry, there was an error. Please try again.' },
            ]);
        } finally {
            setChatLoading(false);
        }
    };

    return (
        <div className="cruise-america-container">
            {/* Header */}
            <header className="cruise-header">
                <div className="cruise-header-content">
                    <img src={cruiseLogo} alt="Cruise America" className="cruise-logo-header" />
                    <p>Find your perfect pre-loved RV with AI-powered assistance</p>
                    <a href="/rv-trip-planner" className="trip-planner-link">
                        ✨ Plan Your RV Trip with AI →
                    </a>
                </div>
            </header>

            {/* Search Bar */}
            <div className="search-section">
                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search by location, model, or price..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="search-input"
                    />
                    <button className="search-button">🔍</button>
                </div>
            </div>

            {/* Main Content */}
            <div className="main-content">
                {/* Inventory Grid */}
                <div className={`inventory-section ${selectedRV ? 'with-chat' : ''}`}>
                    {loading ? (
                        <div className="loading">Loading inventory...</div>
                    ) : filteredInventory.length === 0 ? (
                        <div className="no-results">
                            <p>No RVs found matching "{searchQuery}"</p>
                            <button onClick={() => setSearchQuery('')} className="clear-search">
                                Clear Search
                            </button>
                        </div>
                    ) : (
                        <div className="rv-grid">
                            {filteredInventory.map((rv) => (
                                <div
                                    key={rv.id}
                                    className={`rv-card ${selectedRV?.id === rv.id ? 'selected' : ''}`}
                                    onClick={() => handleRVClick(rv)}
                                >
                                    <div className="rv-image">
                                        <img src={rv.image || 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=400'} alt={rv.title} />
                                    </div>
                                    <div className="rv-details">
                                        <h3>{rv.title}</h3>
                                        <div className="rv-info">
                                            <span className="rv-price">{rv.price}</span>
                                            <span className="rv-location">📍 {rv.location}</span>
                                        </div>
                                        {rv.mileage && <p className="rv-mileage">🛣️ {rv.mileage} miles</p>}
                                        <p className="rv-specs">{rv.details}</p>
                                        <button className="ask-ai-btn">💬 Ask AI</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Chat Sidebar */}
                {selectedRV && (
                    <div className="chat-sidebar">
                        <div className="chat-header">
                            <div className="chat-rv-info">
                                <h3>🤖 AI Assistant</h3>
                                <p className="chat-rv-title">{selectedRV.title}</p>
                                <p className="chat-rv-meta">
                                    {selectedRV.price} • {selectedRV.location}
                                </p>
                            </div>
                            <button className="close-chat" onClick={() => setSelectedRV(null)}>
                                ✕
                            </button>
                        </div>

                        <div className="chat-messages">
                            {chatMessages.map((msg, idx) => (
                                <div key={idx} className={`chat-message ${msg.role}`}>
                                    <div className="message-content">{msg.content}</div>
                                </div>
                            ))}
                            {chatLoading && (
                                <div className="chat-message assistant">
                                    <div className="message-content typing">Thinking...</div>
                                </div>
                            )}
                        </div>

                        <div className="chat-input-container">
                            <input
                                type="text"
                                placeholder="Ask about this RV..."
                                value={chatInput}
                                onChange={(e) => setChatInput(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && handleChatSend()}
                                className="chat-input"
                                disabled={chatLoading}
                            />
                            <button onClick={handleChatSend} disabled={chatLoading} className="send-button">
                                ➤
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CruiseAmerica;
