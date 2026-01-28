import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CONFIG } from '../../config/config';
import './CruiseAmerica.css';
import cruiseLogo from '../../assets/cruise_logo.png';

const formatMessage = (content) => {
    if (!content) return null;

    // Split by lines first to handle bullet points and newlines
    const lines = content.split('\n');

    return lines.map((line, lineIdx) => {
        // Handle bold text (**text**)
        const parts = line.split(/(\*\*.*?\*\*)/g);

        const formattedLine = parts.map((part, partIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={partIdx}>{part.slice(2, -2)}</strong>;
            }
            // Basic link handling [text](url)
            const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
            if (linkMatch) {
                return <a key={partIdx} href={linkMatch[2]} target="_blank" rel="noopener noreferrer">{linkMatch[1]}</a>;
            }
            return part;
        });

        // Add a line break after each line, except the last one
        return (
            <span key={lineIdx}>
                {formattedLine}
                {lineIdx < lines.length - 1 && <br />}
            </span>
        );
    });
};

const CruiseAmerica = () => {
    const [inventory, setInventory] = useState([]);
    const [filteredInventory, setFilteredInventory] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(true);
    const [selectedRV, setSelectedRV] = useState(null);
    const [chatMessages, setChatMessages] = useState([]);
    const [chatInput, setChatInput] = useState('');
    const [chatLoading, setChatLoading] = useState(false);
    const [chatOpen, setChatOpen] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 12;

    // Fetch inventory on mount
    useEffect(() => {
        fetchInventory();
    }, []);

    // Initial welcome message
    useEffect(() => {
        setChatMessages([
            {
                role: 'assistant',
                content: "Hi! I'm your Cruise America virtual assistant. I can help you find an RV or discuss your travel plans. How can I help you today?",
            },
        ]);
    }, []);

    // Filter inventory when search changes
    useEffect(() => {
        const query = searchQuery.trim();
        if (!query) {
            setFilteredInventory(inventory);
            return;
        }

        const lowerQuery = query.toLowerCase();
        // Split by space to allow multi-term partial matching (e.g., "Phoenix Thor" matches "Thor... Phoenix")
        const terms = lowerQuery.split(/\s+/).filter(term => term.length > 0);

        const filtered = inventory.filter((rv) => {
            const searchText = `${rv.title} ${rv.location} ${rv.price} ${rv.details} ${rv.id}`.toLowerCase();
            // AND logic: All terms must be present in the text
            return terms.every(term => searchText.includes(term));
        });
        setFilteredInventory(filtered);
    }, [searchQuery, inventory]);

    // Reset to page 1 when search changes
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, filteredInventory]);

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
        if (!chatInput.trim()) return;

        const userMessage = { role: 'user', content: chatInput };
        setChatMessages((prev) => [...prev, userMessage]);
        setChatInput('');
        setChatLoading(true);

        try {
            const response = await axios.post(`${CONFIG.BACKEND_URL}/cruise/chat`, {
                prompt: chatInput,
                rvId: selectedRV?.id,
                conversationHistory: chatMessages,
            });

            const aiMessage = {
                role: 'assistant',
                content: response.data?.data?.content || response.data?.data?.response || 'Sorry, I could not generate a response.',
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

    // Pagination calculations
    const totalPages = Math.ceil(filteredInventory.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredInventory.slice(indexOfFirstItem, indexOfLastItem);

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const renderPagination = () => {
        const pages = [];
        const maxVisiblePages = 5;

        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage < maxVisiblePages - 1) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        // Previous button
        pages.push(
            <button
                key="prev"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="pagination-btn"
            >
                ‹
            </button>
        );

        // First page
        if (startPage > 1) {
            pages.push(
                <button key={1} onClick={() => handlePageChange(1)} className="pagination-btn">
                    1
                </button>
            );
            if (startPage > 2) {
                pages.push(<span key="dots1" className="pagination-dots">...</span>);
            }
        }

        // Page numbers
        for (let i = startPage; i <= endPage; i++) {
            pages.push(
                <button
                    key={i}
                    onClick={() => handlePageChange(i)}
                    className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
                >
                    {i}
                </button>
            );
        }

        // Last page
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                pages.push(<span key="dots2" className="pagination-dots">...</span>);
            }
            pages.push(
                <button
                    key={totalPages}
                    onClick={() => handlePageChange(totalPages)}
                    className="pagination-btn"
                >
                    {totalPages}
                </button>
            );
        }

        // Next button
        pages.push(
            <button
                key="next"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="pagination-btn"
            >
                ›
            </button>
        );

        return pages;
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
                <div className={`inventory-section ${chatOpen ? 'with-chat' : ''}`}>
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
                        <>
                            <div className="pagination-info">
                                Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, filteredInventory.length)} of {filteredInventory.length} RVs
                            </div>
                            <div className="rv-grid">
                                {currentItems.map((rv) => (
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
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {totalPages > 1 && (
                                <div className="pagination-container">
                                    {renderPagination()}
                                </div>
                            )}
                        </>
                    )}
                </div>

                {/* Chat Sidebar - Always render based on state */}
                {chatOpen && (
                    <div className="chat-sidebar">
                        <div className="chat-header">
                            <div className="chat-rv-info">
                                <h3>🤖 Virtual Assistant</h3>
                                <p className="chat-rv-title">
                                    {selectedRV ? selectedRV.title : "How can I help you today?"}
                                </p>
                                {selectedRV && (
                                    <p className="chat-rv-meta">
                                        {selectedRV.price} • {selectedRV.location}
                                    </p>
                                )}
                            </div>
                            <button className="close-chat" onClick={() => setChatOpen(false)}>
                                ✕
                            </button>
                        </div>

                        <div className="chat-messages">
                            {chatMessages.map((msg, idx) => (
                                <div key={idx} className={`chat-message ${msg.role}`}>
                                    <div className="message-content">{formatMessage(msg.content)}</div>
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

                {/* Floating Chat Button */}
                {!chatOpen && (
                    <button className="chat-toggle-btn" onClick={() => setChatOpen(true)}>
                        💬 Chat with AI
                    </button>
                )}
            </div>
        </div>
    );
};

export default CruiseAmerica;
