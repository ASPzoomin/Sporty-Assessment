# Sports Leagues SPA

A single-page application built with React and TypeScript that displays sports leagues with filtering options and season badge images.

## Features

- Fetch and display sports leagues from TheSportsDB API
- Search leagues by name
- Filter leagues by sport type
- Click on leagues to view season badge images
- Responsive design
- API response caching to avoid repeated calls

## Tech Stack

- React 18
- TypeScript
- CSS for styling
- TheSportsDB API

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

Start the development server:
```bash
npm start
```

The app will run on `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Testing

The project includes comprehensive test cases using Jest and React Testing Library.

### Running Tests

Run all tests:
```bash
npm test
```

Run tests in watch mode (recommended for development):
```bash
npm test
```

Run tests once and exit:
```bash
npm test -- --watchAll=false
```

### Test Coverage

The test suite covers:
- **SearchBar Component**: Input rendering, value display, and change events
- **LeagueList Component**: League rendering, sport/alternate name display, and click events
- **SportDropdown Component**: Select options rendering and change events
- **SeasonBadge Component**: Image rendering with correct src and alt attributes
- **App Component**: Data fetching, search filtering, sport filtering, and badge fetching on league click

All tests use proper mocking for API calls and follow React Testing Library best practices.

## API Usage

- **All Leagues**: `https://www.thesportsdb.com/api/v1/json/3/all_leagues.php`
- **Season Badge**: `https://www.thesportsdb.com/api/v1/json/3/search_all_seasons.php?badge=1&id=<league_id>`

## Design Decisions

- **Component-based Architecture**: Used React functional components with hooks for state management
- **TypeScript**: Added type safety with interfaces for API responses
- **Responsive Design**: CSS Grid and Flexbox for mobile-friendly layout
- **Caching**: Implemented in-memory caching for badge images to reduce API calls
- **Error Handling**: Basic error handling for API failures
- **Minimal Styling**: Focused on functionality with clean, simple UI

## AI Tools Used

- **ChatGPT**: Used for initial project setup, component structure suggestions, and debugging TypeScript errors

## Project Structure

```
src/
├── components/
│   ├── LeagueList.tsx
│   ├── SearchBar.tsx
│   ├── SportDropdown.tsx
│   └── SeasonBadge.tsx
├── App.tsx
├── index.tsx
└── index.css
```

## Requirements Met

- ✅ Fetch and display sports leagues
- ✅ Display required fields (strLeague, strSport, strLeagueAlternate)
- ✅ Search bar for filtering by name
- ✅ Dropdown for filtering by sport type
- ✅ Component-based architecture
- ✅ Responsive UI
- ✅ League click to fetch and display season badge
- ✅ API response caching
