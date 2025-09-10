
# Trending Movies App

A modern React + Vite web app to discover trending movies using The Movie Database (TMDb) API.

## Features
- Search for movies from thousands of collections
- View trending movies sorted by popularity
- Responsive UI with Tailwind CSS
- Loading spinner for async requests
- Movie cards with poster, rating, language, and release year

## Tech Stack
- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TMDb API](https://developer.themoviedb.org/docs)
- ESLint for code quality

## Getting Started

### 1. Clone the repository
```sh
git clone https://github.com/mgsdew/trending_movies.git
cd trending_movies
```

### 2. Install dependencies
```sh
npm install
```

### 3. Setup API Key
Create a `.env` file in the project root:
```
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```
Get your API key from [TMDb](https://developer.themoviedb.org/docs/authentication).

### 4. Run the app
```sh
npm run dev
```
The app will be available at `http://localhost:5173`.

## Scripts
- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview production build
- `npm run lint` — Run ESLint

## Project Structure
```
public/         # Static assets
src/            # Source code
	components/   # React components
	assets/       # Local images/icons
	App.jsx       # Main app logic
	App.css       # App styles
	index.css     # Global styles
```

## API Usage
- Uses TMDb `/discover/movie?sort_by=popularity.desc` endpoint
- API requests require a Bearer token (API key)

## License
MIT
