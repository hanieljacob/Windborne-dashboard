# Live Balloon Constellation App

A real-time visualization of balloon constellation data with weather information from Open-Meteo API.

## Features

- **Real-time Data**: Fetches balloon constellation data from the last 24 hours
- **Weather Integration**: Shows wind and weather data for each balloon position
- **Interactive Map**: Click on balloons to view detailed information
- **CORS Proxy**: Uses allorigins.win to handle cross-origin requests when deployed
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
├── balloon-constellation.html  # Main HTML file
├── styles.css                  # CSS styles
├── app.js                      # JavaScript application logic
├── netlify.toml               # Netlify configuration
├── _redirects                 # Netlify redirects
├── package.json               # Project metadata
└── README.md                  # This file
```

## Files Description

- **balloon-constellation.html**: Main HTML structure and content
- **styles.css**: All CSS styling for the application
- **app.js**: JavaScript logic for data fetching, map rendering, and calculations
- **netlify.toml**: Configuration for Netlify deployment
- **_redirects**: URL routing rules for Netlify
- **package.json**: Project metadata and scripts

## Deployment

### Netlify
1. Upload all files to a Git repository
2. Connect the repository to Netlify
3. The `netlify.toml` file will automatically configure the build settings

### Other Static Hosts
Upload all files to any static hosting provider:
- Vercel
- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront

## Data Sources

- **Balloon Data**: `https://a.windbornesystems.com/treasure/`
- **Weather Data**: `https://api.open-meteo.com/v1/forecast`
- **CORS Proxy**: `https://api.allorigins.win/raw?url=`

## Technologies Used

- **Leaflet.js**: Interactive mapping library
- **OpenStreetMap**: Map tiles
- **Open-Meteo API**: Weather data (no API key required)
- **Vanilla JavaScript**: No frameworks, pure JS
- **CSS3**: Modern styling with flexbox

## Browser Compatibility

Works in all modern browsers that support:
- ES6+ JavaScript features
- Fetch API
- CSS Grid/Flexbox

## License

MIT License
