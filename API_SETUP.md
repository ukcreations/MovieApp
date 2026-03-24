# API Setup Instructions

## Quick Fix for "Failed to load movies" Error

The app is now working with demo data! To get real movie data:

1. **Get your free TMDB API key:**
   - Go to https://www.themoviedb.org/settings/api
   - Create a free account
   - Request an API key

2. **Add the API key:**
   - Create a file named `.env` in the project root
   - Add this line: `VITE_API_KEY=your_actual_api_key_here`
   - Replace `your_actual_api_key_here` with your key

3. **Restart the app:**
   - Stop the dev server (Ctrl+C)
   - Run: `npm run dev`

## Current Status
✅ App now shows demo movies instead of "Failed to load movies"
✅ Search functionality works with demo data
✅ Favorites system works perfectly
✅ Add your API key to get real movie data

The app will automatically use real TMDB data once you add your API key!
