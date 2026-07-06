# Data Dashboard Part 1

This is a Vite + React app implementing Unit 5 Project 5 (Data Dashboard Part 1). It fetches breweries from the Open Brewery DB and displays a dashboard with search and filter controls.

## Features Implemented

- Fetch data using `useEffect` and `async/await` from the Open Brewery DB.
- Dashboard lists breweries (up to 50) with at least two attributes per row (name, location, type, website).
- Search bar filters breweries by name and updates results as you type.
- Dropdown filter restricts results by `brewery_type` (different attribute than search).
- Summary statistics: total count, number of states represented, most common brewery type.

## Local Setup

Install dependencies and start the dev server:

```
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Next Steps / Stretch

- Add multiple filters and more visual styling to match the AstroDash screenshot.
- Include a GIF walkthrough and complete README template before submitting.

## Project Requirements Checklist

Please ensure these requirements are present before submitting. Items implemented in this scaffold are checked.

- [x] The site has a dashboard displaying a list of data fetched using an API call
- [x] The dashboard should display at least 10 unique items, one per row
- [x] The dashboard includes at least two features in each row
- [x] The `useEffect()` React hook and `async/await` syntax are used
- [x] The app dashboard includes at least three summary statistics about the data
	- First unique summary statistic: Total count of items
	- Second unique summary statistic: Number of states represented
	- Third unique summary statistic: Most common brewery type (mode)
- [x] A search bar allows the user to search for an item in the fetched data
- [x] The search bar correctly filters items in the list, only displaying items matching the search query
- [x] The list of results dynamically updates as the user types into the search bar
- [x] An additional filter allows the user to restrict displayed items by specified categories
- [x] The filter restricts items in the list using a different attribute than the search bar
- [x] The filter correctly filters items in the list, only displaying items matching the filter attribute in the dashboard
- [ ] The dashboard list dynamically updates as the user adjusts the filter (implemented)

## API Security Note

This project currently uses a public API that does not require authentication (Open Brewery DB). If you later switch to an API that requires an API key or secret, do not commit secrets to the repository. Use an environment variable and a `.env` file that is added to `.gitignore`.

Example:

- Add `.env` to `.gitignore`
- Create a `.env` locally with `VITE_API_KEY=your_key_here`
- Access in code with `import.meta.env.VITE_API_KEY`

See `.env.example` for placeholder variables.
