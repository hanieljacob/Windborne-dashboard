# Balloon Constellation App

Live website link: https://windborne-balloon-constellation.netlify.app/

A real-time visualization of Windborne’s global balloon constellation, built with **React**, **TypeScript**, and **Leaflet**.  

The app dynamically fetches recent balloon data from Windborne Systems and displays it on an interactive map, enriched with real-time weather information from the **Open-Meteo API**.


## Features

- **Interactive Map** – Click on balloons to view detailed flight and weather info  
- **Weather Integration** – Pulls temperature, wind, and atmospheric data from Open-Meteo  
- **CORS Proxy Handling** – Automatically routes requests through fallback proxies for reliability  
- **Responsive Layout** – Works seamlessly on desktop and mobile screens  


## How It Works

1. **`loadSnapshots()`** (in `fetchProxies.ts`) fetches balloon data for the past 24 hours using multiple fallback CORS proxies.  
2. **`buildBalloons()`** (in `balloons.ts`) transforms that raw data into visual balloon objects.  
3. **`MapView`** renders these balloons on an interactive Leaflet map, letting users click and explore details.  
4. **`InfoPanel`** shows contextual stats or weather info.

## Technologies Used

- **React + TypeScript** – Component-based UI with type safety  
- **Leaflet.js** – For interactive map visualization  
- **Open-Meteo API** – Real-time weather data   


## Data Sources

| Source | Description |
|--------|--------------|
| `https://a.windbornesystems.com/treasure/` | Balloon trajectory data (24 hourly snapshots) |
| `https://api.open-meteo.com/v1/forecast` | Real-time weather information |


## Development

### 1. Install dependencies
```bash
npm install
```
### 2. Run locally
```bash
npm run dev
```
