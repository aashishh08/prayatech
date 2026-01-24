# 🚐 Cruise America RV Sales Demo

A modern, AI-powered RV sales platform that combines web scraping with OpenAI to provide intelligent customer assistance.

## 🎯 Features

### 1. **Real-Time Inventory Scraping**
- Scrapes Cruise America's sales inventory using Puppeteer
- Caches data for 24 hours to reduce load
- Automatic refresh on demand

### 2. **Smart Search**
- Search by location, model, price, or any keyword
- Real-time filtering
- Clean, responsive UI

### 3. **AI-Powered Chat Assistant**
- Click any RV to open AI chat
- Context-aware responses about specific vehicles
- Answers questions like:
  - "Can this fit 5 people?"
  - "Is this good for a cross-country trip?"
  - "What's the fuel economy like?"

### 4. **Knowledge Base Integration**
- Scraped data acts as the knowledge base
- AI has full context of each RV's specs
- Provides accurate, helpful recommendations

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│                   Frontend                       │
│  - React + Redux                                 │
│  - Search Interface                              │
│  - RV Cards Grid                                 │
│  - AI Chat Sidebar                               │
└─────────────────┬───────────────────────────────┘
                  │
                  │ REST API
                  │
┌─────────────────▼───────────────────────────────┐
│                   Backend                        │
│  - Express.js                                    │
│  - Puppeteer Scraper                             │
│  - OpenAI Integration                            │
│  - Data Caching                                  │
└─────────────────────────────────────────────────┘
```

## 📁 File Structure

```
backend/
├── scrapers/
│   └── cruiseAmerica.js       # Puppeteer scraper
├── app/routers/cruise/
│   └── index.js               # API routes
├── data/
│   └── cruise-inventory.json  # Cached inventory
└── test-scraper.js            # Test script

frontend_ai/src/pages/CruiseAmerica/
├── index.jsx                  # Main component
└── CruiseAmerica.css          # Styling
```

## 🚀 API Endpoints

### GET `/cruise/inventory`
Get all RV inventory
```bash
curl http://localhost:2000/cruise/inventory
```

Query params:
- `refresh=true` - Force fresh scrape

### GET `/cruise/inventory/:id`
Get specific RV details
```bash
curl http://localhost:2000/cruise/inventory/rv-1
```

### POST `/cruise/chat`
AI chat with RV context
```bash
curl -X POST http://localhost:2000/cruise/chat \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Can this fit 5 people?",
    "rvId": "rv-1",
    "conversationHistory": []
  }'
```

### POST `/cruise/search`
Search inventory
```bash
curl -X POST http://localhost:2000/cruise/search \
  -H "Content-Type: application/json" \
  -d '{"query": "Los Angeles"}'
```

## 🎨 Frontend Usage

Navigate to:
```
http://localhost:4000/cruise-america
```

### User Flow:
1. **Search** - Type location or keyword
2. **Browse** - View filtered RV cards
3. **Click** - Select an RV to open AI chat
4. **Ask** - Get intelligent answers about the vehicle

## 🧪 Testing the Scraper

Run the test script:
```bash
cd backend
node test-scraper.js
```

This will:
- Launch Puppeteer
- Scrape the Cruise America inventory page
- Save results to `data/cruise-inventory.json`
- Display sample listing

## 🔧 Configuration

The scraper uses these selectors (adjust if page structure changes):
```javascript
// In scrapers/cruiseAmerica.js
const rvCards = document.querySelectorAll('[class*="vehicle"]');
```

## 💡 How It Works

### 1. Data Collection
```javascript
// Scraper runs and extracts:
{
  id: "rv-1",
  title: "2019 Cruise America C-25",
  price: "$45,900",
  location: "Phoenix, AZ",
  mileage: "45,000",
  details: "Sleeps 5, Gas, Automatic"
}
```

### 2. Knowledge Base
When user clicks an RV, the AI receives:
```
You are assisting with:
- Title: 2019 Cruise America C-25
- Price: $45,900
- Location: Phoenix, AZ
- Mileage: 45,000
- Details: Sleeps 5, Gas, Automatic
```

### 3. Intelligent Responses
AI can now answer specific questions:
- "Yes, this C-25 sleeps 5 people comfortably..."
- "At $45,900, this is competitively priced for a 2019 model..."

## 🎯 Demo Features

✅ **Search Bar** - Find RVs by any keyword  
✅ **Visual Cards** - Premium design with hover effects  
✅ **AI Chat** - Context-aware assistance  
✅ **Real Data** - Scraped from Cruise America  
✅ **Responsive** - Works on all devices  
✅ **Animations** - Smooth transitions and effects  

## 🔮 Future Enhancements

- [ ] Add price range filters
- [ ] Map view of RV locations
- [ ] Save favorite RVs
- [ ] Email notifications for new inventory
- [ ] Compare multiple RVs side-by-side
- [ ] Integration with financing calculators

## 📝 Notes

- Mock data is provided in `data/cruise-inventory.json` for demo
- Scraper may need selector updates if Cruise America changes their site
- AI responses are powered by GPT-4 Turbo
- Cache expires after 24 hours

---

**Built with ❤️ for PrayaTech**
