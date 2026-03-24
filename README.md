# Movie List App

A modern React application for searching and managing favorite movies using The Movie Database (TMDB) API.

## Features

- 🔍 Search for movies by title
- ⭐ Add/remove movies from favorites
- 📱 Responsive design
- 🎬 View popular movies
- 💾 Persistent favorites using localStorage

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **TMDB API** - Movie data source
- **CSS3** - Styling with custom CSS

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   
4. Get your TMDB API key:
   - Visit [TMDB Settings](https://www.themoviedb.org/settings/api)
   - Sign up for an account
   - Request an API key
   - Add it to your `.env` file:
     ```
     VITE_API_KEY=your_api_key_here
     ```

5. Start the development server:
   ```bash
   npm run dev
   ```

6. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── MovieCard.jsx   # Movie card component
│   └── NavBar.jsx      # Navigation bar
├── contexts/           # React contexts
│   └── MovieContext.jsx # Movie state management
├── hooks/              # Custom React hooks
│   └── useMovieContext.js
├── pages/              # Page components
│   ├── Home.jsx        # Home page with search
│   └── Favorites.jsx   # Favorites page
├── services/           # API services
│   └── api.js          # TMDB API functions
└── css/                # Stylesheets
    ├── App.css
    ├── Home.css
    ├── MovieCard.css
    └── ...
```

## Usage

1. **Search Movies**: Use the search bar on the home page to find movies
2. **View Popular**: Browse popular movies on the home page
3. **Add to Favorites**: Click the heart icon on any movie card
4. **View Favorites**: Navigate to the Favorites page to see your saved movies
5. **Remove from Favorites**: Click the heart icon again to remove

## Error Handling

The application includes comprehensive error handling for:
- Missing API keys
- Network failures
- Invalid search queries
- Empty states

## Recent Fixes

All ESLint errors and warnings have been resolved. See [FIXES.md](./FIXES.md) for detailed information about recent improvements and bug fixes.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
