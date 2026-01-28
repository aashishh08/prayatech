# Testing the America & RV Guards

## Manual API Testing

You can test the guards by making direct API calls. Use curl or Postman to test:

### Test 1: Valid Greece Question (Should be BLOCKED)
```bash
curl -X POST http://localhost:2000/gpt/assistent \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "what are some places to visit in greece",
    "_old": [],
    "location": null
  }'
```

**Expected Response**: America-focused redirect message
```json
{
  "status": 200,
  "message": "Content Generated",
  "data": {
    "content": "🇺🇸 Great question, but here's the thing – I'm your specialized travel expert for incredible destinations across America and RV adventures in the USA!..."
  }
}
```

---

### Test 2: Valid US Question (Should PASS)
```bash
curl -X POST http://localhost:2000/gpt/assistent \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "What are the best places to visit in Colorado?",
    "_old": [],
    "location": "Colorado"
  }'
```

**Expected Response**: Full detailed response about Colorado

---

### Test 3: Non-Travel Question (Should be BLOCKED)
```bash
curl -X POST http://localhost:2000/gpt/assistent \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Help me write my math homework",
    "_old": [],
    "location": null
  }'
```

**Expected Response**: Travel-focused redirect message
```json
{
  "status": 200,
  "message": "Content Generated",
  "data": {
    "content": "🌎 I'm your dedicated travel assistant focused on American destinations and RV travel!..."
  }
}
```

---

### Test 4: Valid RV Question (Should PASS)
```bash
curl -X POST http://localhost:2000/gpt/assistent \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Plan a 5-day RV trip through Arizona",
    "_old": [],
    "location": "Arizona"
  }'
```

**Expected Response**: Detailed RV itinerary for Arizona

---

### Test 5: Paris Question (Should be BLOCKED)
```bash
curl -X POST http://localhost:2000/gpt/assistent \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Tell me about visiting Paris and the Eiffel Tower",
    "_old": [],
    "location": null
  }'
```

**Expected Response**: America-focused redirect message

---

## Debugging Steps

If Greece questions are still getting full responses:

### Step 1: Restart Backend
```bash
# In the terminal running backend:
# Press Ctrl+C to stop the server
# Run:
npm run dev
```

The nodemon watcher should automatically restart when the file changed, but a manual restart ensures clean state.

### Step 2: Check Backend Logs
The terminal should show:
```
[nodemon] restarting due to changes...
[nodemon] starting `node index.js`
Server Running on 2000
```

### Step 3: Clear Browser Cache
- Chrome: Cmd+Shift+Delete → Clear cache
- Or use the frontend in incognito/private mode

### Step 4: Test via cURL
Don't rely on the frontend for testing - test directly with cURL to bypass frontend caching:

```bash
# Test Greece question
curl -X POST http://localhost:2000/gpt/assistent \
  -H "Content-Type: application/json" \
  -d '{"prompt": "greece", "_old": [], "location": null}'
```

---

## Expected Behavior After Fix

| Question | Guard 1 | Guard 2 | Result |
|----------|---------|---------|--------|
| "Greece travel" | ✅ PASS | ❌ FAIL | Redirect to US focus |
| "Colorado RV trip" | ✅ PASS | ✅ PASS | Full response |
| "Math homework" | ❌ FAIL | - | Redirect to travel focus |
| "Paris hotels" | ✅ PASS | ❌ FAIL | Redirect to US focus |
| "Texas attractions" | ✅ PASS | ✅ PASS | Full response |

---

## Common Issues & Fixes

### Issue: Still Getting Full Greece Response
**Cause**: Old response cached in browser or backend not restarted
**Fix**: 
1. Restart backend: `npm run dev`
2. Clear browser cache
3. Test with cURL directly

### Issue: All Questions Getting Blocked
**Cause**: Guards too restrictive or guards checking in wrong order
**Fix**: Check the order in `/assistent` endpoint - Guard 1 (travel) should come FIRST

### Issue: Questions Taking Too Long
**Cause**: GPT is being called for every question
**Fix**: Expected if guards pass. But if guards are working, non-relevant questions should return instantly.

---

## Verification Checklist

- [ ] Backend restarted after code changes
- [ ] Terminal shows "restarting due to changes"
- [ ] Browser cache cleared
- [ ] Test with cURL for Greece question
- [ ] Verify response contains "🇺🇸" emoji and America focus
- [ ] Test with US question to verify it still works
- [ ] Test RV question to verify RV focus works

---

**Note**: The guards should work immediately after the backend restarts. If not working after restart, there may be a code issue or the changes weren't saved properly.
