# America & RV Travel Guards Implementation

## Overview
This document outlines the implementation of enhanced guards to ensure all questions asked to the AI Travel Assistant are:
1. Related to travel and RV adventures
2. Specifically focused on American destinations and states

## Implementation Details

### Location: `/backend/app/routers/chatgpt/index.js`

### Guard Functions

#### 1. `isAmericaRelated(prompt)` 
**Purpose**: Validates that questions are about America/American destinations

**Checks:**
- **US Keywords**: Detects mentions of "USA", "United States", "American", "RV trip", "road trip", etc.
- **US States**: Recognizes all 50 states by name
- **Major US Cities**: Detects mentions of major American cities (NYC, LA, Chicago, Miami, Denver, Boston, etc.)
- **American Landmarks**: Identifies famous US attractions (Yellowstone, Grand Canyon, Route 66, National Parks, etc.)

**Returns:**
- `true`: If question is America-related
- `false`: If question is about non-American destinations

#### 2. `isTravelRelated(prompt)`
**Purpose**: Validates that questions are about travel topics

**Travel Keywords Detected:**
- Travel activities: travel, trip, visit, tour, explore, itinerary, plan, route
- Accommodations: hotel, stay, booking, reservation, accommodation, rv, camper, motorhome
- Dining & Food: restaurant, cafe, dining, food
- Attractions: museum, beach, mountain, park, attraction, landmark
- Culture: culture, festival, market, shopping, nightlife
- Transportation: taxi, bus, train, flight, airport, drive
- Logistics: weather, climate, visa, camping, scenic

**Blocked Topics** (non-travel):
- Politics, government policy
- Medical/health advice
- Legal advice
- Financial/investment advice
- Homework, essays, assignments
- Coding, programming
- Academic subjects (history, math, science)
- Sports, games, movies, music
- Recipes and cooking advice

### Guard Workflow

```
User Question
    ↓
[Guard 1: Travel Related Check]
    ├─ FAIL → Redirect with friendly travel-focused message
    └─ PASS ↓
[Guard 2: America Related Check]
    ├─ FAIL → Redirect with focus on American destinations
    └─ PASS ↓
[Allowed Response]
    └─ Process with AI (GPT-4 Turbo)
```

### Response Messages

#### Non-Travel Question Response
When a user asks about non-travel topics, they receive:
```
🌎 I'm your dedicated travel assistant focused on American destinations and RV travel! 
I'd love to help you plan amazing trips across the beautiful USA. 🚗

I can assist with:
✈️ Travel planning for American destinations
🏨 Hotels, accommodations, and RV parks
🍽️ Dining recommendations and local cuisines
🎭 Attractions, activities, and cultural experiences
🗺️ Road trip planning and route suggestions
🚐 RV travel tips and camping advice
📍 American cities and state attractions
🏞️ National parks and scenic routes

[Helpful examples provided]
```

#### Non-American Destination Response
When a user asks about non-American destinations, they receive:
```
🇺🇸 Great question, but here's the thing – I'm your specialized travel expert 
for incredible destinations across America and RV adventures in the USA!

I'm best at helping with:
🗽 NYC, LA, Chicago, Miami, and other American cities
🏜️ Stunning American destinations (Grand Canyon, Yellowstone, etc.)
🚐 RV trips and cross-country road adventures
🏞️ National Parks and scenic American routes
🌊 Beautiful beaches, mountains, and deserts across the US

[Helpful examples provided]
```

### System Prompt Enhancement

The AI's system prompt has been updated to:
- **Primary Focus**: American destinations and RV travel
- **Specialization**: US national parks, road trips, scenic routes, major cities, hidden gems
- **Boundaries**: Exclusively focuses on USA travel topics
- **RV Expertise**: Includes campground suggestions, route planning, driving times
- **Response Format**: Structured answers with specific recommendations, costs, timing, insider tips

### Example Validations

**✅ ALLOWED Questions:**
- "What are the best national parks in Colorado?"
- "Plan a Route 66 road trip for me"
- "Best RV camping spots in California"
- "Tell me about visiting Miami beaches"
- "How long does it take to drive from NYC to LA?"
- "What's the best time to visit Yellowstone?"
- "Recommend hotels in Austin, Texas"

**❌ BLOCKED Questions:**
- "Tell me about the Eiffel Tower" (Non-American)
- "Help me with my history homework" (Non-travel)
- "What's the stock market today?" (Non-travel)
- "How do I become a programmer?" (Non-travel)
- "What's happening in politics?" (Blocked topic)
- "Tell me about Japanese culture" (Non-American)

### Key Features

1. **Comprehensive Coverage**: Recognizes all 50 US states and 30+ major cities
2. **Keyword Matching**: Detects travel-related terminology and blocked topics
3. **Multi-level Filtering**: Two distinct guards ensure quality control
4. **Friendly Redirects**: Smooth, helpful messages guide users back to travel topics
5. **RV Focus**: Special attention to camper, motorhome, and road trip keywords
6. **American Landmarks**: Detects major US attractions (Yellowstone, Grand Canyon, etc.)

### Configuration Notes

- Both guards run sequentially before AI response generation
- If either guard fails, the user receives a redirect message (not an error)
- The guards use case-insensitive matching for better accuracy
- States are matched as partial strings to catch variants (e.g., "New York" matches "york")

### Testing Recommendations

Test the implementation with various question types:

1. **Valid Travel Questions**:
   - "Best beaches in Florida?"
   - "RV trip through the Southwest?"
   - "Hotels in Denver?"

2. **Non-Travel Questions**:
   - "What's 2+2?"
   - "Help with my essay"
   - "Stock market update?"

3. **Non-American Destinations**:
   - "Tell me about Rome"
   - "Paris hotels?"
   - "Tokyo attractions?"

4. **Edge Cases**:
   - "How is the weather?" (Too vague - needs travel keyword)
   - "Royal Caribbean cruises" (May reference Cruise America, but needs travel context)
   - "Can I drive to Canada from Arizona?" (US-based, travel-related - should allow)

## Future Enhancements

1. **AI-Powered Validation**: Use a separate lightweight model to validate context
2. **User Location Tracking**: Remember user's current/preferred US location
3. **Contextual Understanding**: Better handle questions that mention multiple countries
4. **Feedback System**: Track which questions get rejected to fine-tune guards
5. **Expandable Lists**: Easily add more cities, landmarks, and keywords
6. **Multi-language Support**: Extend to handle questions in different languages

## Maintenance

To add new keywords or cities:

1. Edit the respective arrays in `isAmericaRelated()`:
   - `usStates`: Add new state keywords
   - `usCities`: Add new city names
   - `americaKeywords`: Add new America-specific terms

2. Edit the arrays in `isTravelRelated()`:
   - `travelKeywords`: Add new travel terms
   - `blockedTopics`: Add new blocked topics

3. Test thoroughly before deployment

---

**Implementation Date**: January 2026
**Status**: Active
**Maintained by**: Development Team
