import React, { useState, useCallback, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Layers, Thermometer, Wind, Droplets, Eye, MapPin, X, Loader2, Play, Pause, Settings, RefreshCw, AlertTriangle, Info } from 'lucide-react';

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const VADODARA = { lat: 22.3119, lon: 73.1723 };
const API_BASE = 'http://127.0.0.1:8000';

const conditionIcons = {
  Sunny: '☀️',
  Cloudy: '☁️',
  Foggy: '🌫️',
  Rain: '🌧️',
  Snow: '❄️',
  Storm: '⛈️',
  Humid: '💦',
};

// Component that handles map click events
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

// List of 25 weather station cities
const MAP_CITIES = [
  { name: "Vadodara", lat: 22.3119, lon: 73.1723 },
  { name: "Ahmedabad", lat: 23.0225, lon: 72.5714 },
  { name: "Surat", lat: 21.1702, lon: 72.8311 },
  { name: "Rajkot", lat: 22.3039, lon: 70.8022 },
  { name: "Mumbai", lat: 19.0760, lon: 72.8777 },
  { name: "Pune", lat: 18.5204, lon: 73.8567 },
  { name: "Indore", lat: 22.7196, lon: 75.8577 },
  { name: "Bhopal", lat: 23.2599, lon: 77.4126 },
  { name: "Jaipur", lat: 26.9124, lon: 75.7873 },
  { name: "Udaipur", lat: 24.5854, lon: 73.7125 },
  { name: "Gandhinagar", lat: 23.2156, lon: 72.6369 },
  { name: "Bhavnagar", lat: 21.7645, lon: 72.1519 },
  { name: "Jamnagar", lat: 22.4707, lon: 70.0577 },
  { name: "Bhuj", lat: 23.2420, lon: 69.6669 },
  { name: "Anand", lat: 22.5645, lon: 72.9289 },
  { name: "Nadiad", lat: 22.6916, lon: 72.8634 },
  { name: "Bharuch", lat: 21.7051, lon: 72.9959 },
  { name: "Valsad", lat: 20.5993, lon: 72.9342 },
  { name: "Godhra", lat: 22.7758, lon: 73.6143 },
  { name: "Delhi", lat: 28.6139, lon: 77.2090 },
  { name: "Bengaluru", lat: 12.9716, lon: 77.5946 },
  { name: "Chennai", lat: 13.0827, lon: 80.2707 },
  { name: "Kolkata", lat: 22.5726, lon: 88.3639 },
  { name: "Hyderabad", lat: 17.3850, lon: 78.4867 },
  { name: "Karachi", lat: 24.8607, lon: 67.0011 },
];

// Simulated extreme summer heatwave weather data to verify Orange (>40) and Red (>45) temperature alerts
const DEMO_HEATWAVE_DATA = [
  { name: "Vadodara", lat: 22.3119, lon: 73.1723, temperature: 43.5, humidity: 32, windSpeed: 28.0, windDirection: 220, condition: "Sunny" },
  { name: "Ahmedabad", lat: 23.0225, lon: 72.5714, temperature: 47.2, humidity: 28, windSpeed: 32.0, windDirection: 230, condition: "Sunny" },
  { name: "Surat", lat: 21.1702, lon: 72.8311, temperature: 41.5, humidity: 45, windSpeed: 24.0, windDirection: 210, condition: "Cloudy" },
  { name: "Rajkot", lat: 22.3039, lon: 70.8022, temperature: 45.8, humidity: 30, windSpeed: 30.0, windDirection: 225, condition: "Sunny" },
  { name: "Mumbai", lat: 19.0760, lon: 72.8777, temperature: 34.2, humidity: 75, windSpeed: 18.0, windDirection: 200, condition: "Humid" },
  { name: "Pune", lat: 18.5204, lon: 73.8567, temperature: 32.5, humidity: 62, windSpeed: 15.0, windDirection: 190, condition: "Cloudy" },
  { name: "Indore", lat: 22.7196, lon: 75.8577, temperature: 42.1, humidity: 35, windSpeed: 25.0, windDirection: 220, condition: "Sunny" },
  { name: "Bhopal", lat: 23.2599, lon: 77.4126, temperature: 41.2, humidity: 38, windSpeed: 20.0, windDirection: 215, condition: "Sunny" },
  { name: "Jaipur", lat: 26.9124, lon: 75.7873, temperature: 44.8, humidity: 25, windSpeed: 28.0, windDirection: 240, condition: "Sunny" },
  { name: "Udaipur", lat: 24.5854, lon: 73.7125, temperature: 42.7, humidity: 29, windSpeed: 22.0, windDirection: 230, condition: "Sunny" },
  { name: "Gandhinagar", lat: 23.2156, lon: 72.6369, temperature: 46.5, humidity: 27, windSpeed: 31.0, windDirection: 235, condition: "Sunny" },
  { name: "Bhavnagar", lat: 21.7645, lon: 72.1519, temperature: 40.8, humidity: 48, windSpeed: 22.0, windDirection: 210, condition: "Cloudy" },
  { name: "Jamnagar", lat: 22.4707, lon: 70.0577, temperature: 40.2, humidity: 50, windSpeed: 25.0, windDirection: 220, condition: "Cloudy" },
  { name: "Bhuj", lat: 23.2420, lon: 69.6669, temperature: 48.5, humidity: 22, windSpeed: 35.0, windDirection: 245, condition: "Sunny" },
  { name: "Anand", lat: 22.5645, lon: 72.9289, temperature: 44.1, humidity: 34, windSpeed: 26.0, windDirection: 225, condition: "Sunny" },
  { name: "Nadiad", lat: 22.6916, lon: 72.8634, temperature: 43.9, humidity: 33, windSpeed: 27.0, windDirection: 220, condition: "Sunny" },
  { name: "Bharuch", lat: 21.7051, lon: 72.9959, temperature: 42.4, humidity: 42, windSpeed: 25.0, windDirection: 215, condition: "Sunny" },
  { name: "Valsad", lat: 20.5993, lon: 72.9342, temperature: 33.5, humidity: 70, windSpeed: 19.0, windDirection: 205, condition: "Rain" },
  { name: "Godhra", lat: 22.7758, lon: 73.6143, temperature: 45.1, humidity: 30, windSpeed: 29.0, windDirection: 225, condition: "Sunny" },
  { name: "Delhi", lat: 28.6139, lon: 77.2090, temperature: 39.5, humidity: 40, windSpeed: 16.0, windDirection: 180, condition: "Sunny" },
  { name: "Bengaluru", lat: 12.9716, lon: 77.5946, temperature: 30.2, humidity: 55, windSpeed: 12.0, windDirection: 160, condition: "Sunny" },
  { name: "Chennai", lat: 13.0827, lon: 80.2707, temperature: 38.4, humidity: 65, windSpeed: 20.0, windDirection: 170, condition: "Sunny" },
  { name: "Kolkata", lat: 22.5726, lon: 88.3639, temperature: 36.8, humidity: 72, windSpeed: 15.0, windDirection: 150, condition: "Cloudy" },
  { name: "Hyderabad", lat: 17.3850, lon: 78.4867, temperature: 37.5, humidity: 48, windSpeed: 18.0, windDirection: 185, condition: "Sunny" },
  { name: "Karachi", lat: 24.8607, lon: 67.0011, temperature: 29.8, humidity: 80, windSpeed: 22.0, windDirection: 240, condition: "Foggy" },
];

// Simulated cool breeze weather data to verify Blue (30-40) and Green (<30) temperature alerts
const DEMO_COOL_DATA = [
  { name: "Vadodara", lat: 22.3119, lon: 73.1723, temperature: 28.5, humidity: 65, windSpeed: 12.0, windDirection: 45, condition: "Cloudy" },
  { name: "Ahmedabad", lat: 23.0225, lon: 72.5714, temperature: 29.2, humidity: 60, windSpeed: 10.0, windDirection: 50, condition: "Sunny" },
  { name: "Surat", lat: 21.1702, lon: 72.8311, temperature: 30.5, humidity: 70, windSpeed: 14.0, windDirection: 40, condition: "Rain" },
  { name: "Rajkot", lat: 22.3039, lon: 70.8022, temperature: 27.8, humidity: 62, windSpeed: 11.0, windDirection: 45, condition: "Sunny" },
  { name: "Mumbai", lat: 19.0760, lon: 72.8777, temperature: 29.4, humidity: 85, windSpeed: 15.0, windDirection: 35, condition: "Rain" },
  { name: "Pune", lat: 18.5204, lon: 73.8567, temperature: 24.5, humidity: 75, windSpeed: 8.0, windDirection: 20, condition: "Cloudy" },
  { name: "Indore", lat: 22.7196, lon: 75.8577, temperature: 26.2, humidity: 58, windSpeed: 9.0, windDirection: 55, condition: "Sunny" },
  { name: "Bhopal", lat: 23.2599, lon: 77.4126, temperature: 27.5, humidity: 60, windSpeed: 11.0, windDirection: 50, condition: "Cloudy" },
  { name: "Jaipur", lat: 26.9124, lon: 75.7873, temperature: 31.2, humidity: 45, windSpeed: 12.0, windDirection: 60, condition: "Sunny" },
  { name: "Udaipur", lat: 24.5854, lon: 73.7125, temperature: 28.9, humidity: 52, windSpeed: 10.0, windDirection: 55, condition: "Sunny" },
  { name: "Gandhinagar", lat: 23.2156, lon: 72.6369, temperature: 29.0, humidity: 61, windSpeed: 11.0, windDirection: 45, condition: "Sunny" },
  { name: "Bhavnagar", lat: 21.7645, lon: 72.1519, temperature: 29.8, humidity: 72, windSpeed: 13.0, windDirection: 40, condition: "Cloudy" },
  { name: "Jamnagar", lat: 22.4707, lon: 70.0577, temperature: 28.2, humidity: 75, windSpeed: 14.0, windDirection: 45, condition: "Cloudy" },
  { name: "Bhuj", lat: 23.2420, lon: 69.6669, temperature: 30.8, humidity: 50, windSpeed: 16.0, windDirection: 55, condition: "Sunny" },
  { name: "Anand", lat: 22.5645, lon: 72.9289, temperature: 28.7, humidity: 66, windSpeed: 11.0, windDirection: 45, condition: "Sunny" },
  { name: "Nadiad", lat: 22.6916, lon: 72.8634, temperature: 28.6, humidity: 64, windSpeed: 12.0, windDirection: 45, condition: "Sunny" },
  { name: "Bharuch", lat: 21.7051, lon: 72.9959, temperature: 29.5, humidity: 68, windSpeed: 13.0, windDirection: 40, condition: "Sunny" },
  { name: "Valsad", lat: 20.5993, lon: 72.9342, temperature: 27.2, humidity: 82, windSpeed: 15.0, windDirection: 30, condition: "Rain" },
  { name: "Godhra", lat: 22.7758, lon: 73.6143, temperature: 28.1, humidity: 60, windSpeed: 10.0, windDirection: 50, condition: "Sunny" },
  { name: "Delhi", lat: 28.6139, lon: 77.2090, temperature: 26.5, humidity: 70, windSpeed: 8.0, windDirection: 10, condition: "Storm" },
  { name: "Bengaluru", lat: 12.9716, lon: 77.5946, temperature: 22.4, humidity: 80, windSpeed: 12.0, windDirection: 80, condition: "Cloudy" },
  { name: "Chennai", lat: 13.0827, lon: 80.2707, temperature: 32.8, humidity: 75, windSpeed: 16.0, windDirection: 70, condition: "Sunny" },
  { name: "Kolkata", lat: 22.5726, lon: 88.3639, temperature: 31.5, humidity: 80, windSpeed: 11.0, windDirection: 90, condition: "Cloudy" },
  { name: "Hyderabad", lat: 17.3850, lon: 78.4867, temperature: 30.2, humidity: 70, windSpeed: 9.0, windDirection: 85, condition: "Sunny" },
  { name: "Karachi", lat: 24.8607, lon: 67.0011, temperature: 25.4, humidity: 78, windSpeed: 18.0, windDirection: 60, condition: "Cloudy" },
];

const getWindDirectionCardinal = (deg) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(((deg % 360) / 22.5)) % 16;
  return directions[index];
};

// Custom animated wind particle overlay using HTML5 canvas inside Leaflet
const WindyCanvasOverlay = ({ stations, particleCount, speedScale, trailLength }) => {
  const map = useMap();
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const container = map.getContainer();
    const canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '400';
    container.appendChild(canvas);
    canvasRef.current = canvas;

    const ctx = canvas.getContext('2d');
    let width = canvas.width = container.clientWidth;
    let height = canvas.height = container.clientHeight;

    // We divide the screen into a 30x20 grid to interpolate wind vectors
    const gridCols = 30;
    const gridRows = 20;
    const cellW = width / gridCols;
    const cellH = height / gridRows;
    let windGrid = [];

    // Recalculate grid based on map screen points
    const updateGrid = () => {
      width = canvas.width = container.clientWidth;
      height = canvas.height = container.clientHeight;
      if (!stations || stations.length === 0) return;

      const newGrid = [];
      for (let r = 0; r < gridRows; r++) {
        const gy = (r + 0.5) * cellH;
        for (let c = 0; c < gridCols; c++) {
          const gx = (c + 0.5) * cellW;
          // Project screen coordinates to latlng to compute spatial interpolation
          const latlng = map.containerPointToLatLng([gx, gy]);

          let totalWeight = 0;
          let sumU = 0;
          let sumV = 0;

          stations.forEach(station => {
            const dLat = station.lat - latlng.lat;
            const dLon = station.lon - latlng.lng;
            // IDW weighting
            const distSq = dLat * dLat + dLon * dLon + 0.001;
            const weight = 1.0 / distSq;

            // Flow direction is (270 - windDirection)
            const angleRad = ((270 - station.windDirection) * Math.PI) / 180;
            const u = Math.cos(angleRad) * station.windSpeed;
            const v = Math.sin(angleRad) * station.windSpeed;

            sumU += u * weight;
            sumV += v * weight;
            totalWeight += weight;
          });

          newGrid.push({
            u: sumU / totalWeight,
            v: sumV / totalWeight,
          });
        }
      }
      windGrid = newGrid;
    };

    updateGrid();

    // Set up particles
    let particles = [];
    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          age: Math.floor(Math.random() * 80),
          maxAge: 40 + Math.floor(Math.random() * 40),
        });
      }
    };
    initParticles();

    // Map listeners to update coordinate projections
    const onMapMove = () => {
      updateGrid();
    };

    map.on('move', onMapMove);
    map.on('resize', onMapMove);

    // Animation Loop
    const draw = () => {
      if (!stations || stations.length === 0) {
        animationRef.current = requestAnimationFrame(draw);
        return;
      }

      // Fade canvas slightly to leave trails
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0, 0, 0, ${1 - trailLength})`;
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';

      // Draw particle strokes
      ctx.strokeStyle = 'rgba(0, 229, 255, 0.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();

      particles.forEach(p => {
        const col = Math.floor(p.x / cellW);
        const row = Math.floor(p.y / cellH);

        let vector = { u: 0, v: 0 };
        if (col >= 0 && col < gridCols && row >= 0 && row < gridRows) {
          vector = windGrid[row * gridCols + col] || vector;
        }

        const prevX = p.x;
        const prevY = p.y;

        // Apply speed factors (windSpeed is in km/h)
        const dx = vector.u * speedScale * 0.12;
        const dy = -vector.v * speedScale * 0.12; // Invert Y for screen coordinates

        p.x += dx;
        p.y += dy;
        p.age++;

        ctx.moveTo(prevX, prevY);
        ctx.lineTo(p.x, p.y);

        // Reset particle if it hits edge or expires
        if (p.age >= p.maxAge || p.x < 0 || p.x > width || p.y < 0 || p.y > height) {
          p.x = Math.random() * width;
          p.y = Math.random() * height;
          p.age = 0;
          p.maxAge = 40 + Math.floor(Math.random() * 40);
        }
      });

      ctx.stroke();
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      map.off('move', onMapMove);
      map.off('resize', onMapMove);
      if (canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, [stations, particleCount, speedScale, trailLength, map]);

  return null;
};

// Leaflet markers style helpers
const createStationIcon = (temp) => {
  const colorMap = {
    red: { bg: '#dc2626', pulse: 'rgba(220, 38, 38, 0.4)' },      // Above 45
    orange: { bg: '#f97316', pulse: 'rgba(249, 115, 22, 0.4)' },  // Above 40 (and <= 45)
    blue: { bg: '#2563eb', pulse: 'rgba(37, 99, 235, 0.4)' },     // 30 to 40
    green: { bg: '#10b981', pulse: 'rgba(16, 185, 129, 0.4)' },   // Below 30
  };

  let color = 'green';
  if (temp > 45) color = 'red';
  else if (temp > 40) color = 'orange';
  else if (temp >= 30) color = 'blue';

  const theme = colorMap[color];

  return L.divIcon({
    className: '',
    html: `
      <div style="
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        border-radius: 50%;
        background: ${theme.bg};
        border: 2px solid rgba(255,255,255,0.85);
        box-shadow: 0 4px 12px rgba(0,0,0,0.4);
        font-size: 11px;
        font-weight: 800;
        color: white;
        transition: all 0.2s ease;
        cursor: pointer;
      ">
        <div style="
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid ${theme.bg};
          opacity: 0.8;
          animation: pulse-ring 1.8s cubic-bezier(0.24, 0, 0.38, 1) infinite;
        "></div>
        <span style="position: relative; z-index: 10;">${Math.round(temp)}°</span>
      </div>
    `,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });
};

const createWindArrowIcon = (windSpeed, windDirection) => {
  return L.divIcon({
    className: '',
    html: `
      <div style="
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 44px;
        height: 44px;
      ">
        <div style="
          transform: rotate(${windDirection}deg);
          transition: transform 0.3s ease;
          width: 24px;
          height: 24px;
          color: #00E5FF;
          display: flex;
          align-items: center;
          justify-content: center;
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
        ">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="3" stroke="currentColor" style="width: 18px; height: 18px;">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
          </svg>
        </div>
        <div style="
          background: rgba(11, 15, 25, 0.9);
          border: 1px solid rgba(0, 229, 255, 0.5);
          border-radius: 4px;
          padding: 1px 4px;
          font-size: 8px;
          font-weight: 800;
          color: #00E5FF;
          white-space: nowrap;
          margin-top: 1px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.4);
        ">
          ${Math.round(windSpeed)} km/h
        </div>
      </div>
    `,
    iconSize: [44, 44],
    iconAnchor: [22, 22],
  });
};

const MapPage = () => {
  // Coordinates Tapped States
  const [clickedPos, setClickedPos] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [vadodaraWeather, setVadodaraWeather] = useState(null);
  const [activeLayer, setActiveLayer] = useState('dark');

  // Stations Multi-Weather States
  const [stations, setStations] = useState([]);
  const [stationsLoading, setStationsLoading] = useState(false);
  const [stationsError, setStationsError] = useState(null);
  const [selectedStation, setSelectedStation] = useState(null);

  // Windy.com Custom Toggles & Sliders
  const [showWindOverlay, setShowWindOverlay] = useState(true);
  const [viewMode, setViewMode] = useState('temperature'); // 'temperature' or 'wind'
  const [weatherSource, setWeatherSource] = useState('realtime'); // 'realtime', 'demo_heatwave', 'demo_cool'
  const [particleCount, setParticleCount] = useState(800);
  const [particleSpeed, setParticleSpeed] = useState(1.2);
  const [trailLength, setTrailLength] = useState(0.92);

  // Fetch Vadodara (home) real-time weather once
  useEffect(() => {
    fetch(`${API_BASE}/api/weather/realtime?city=Vadodara`)
      .then(r => r.json())
      .then(setVadodaraWeather)
      .catch(() => {});
  }, []);

  // Fetch Stations data based on Source (Real-Time vs Simulation Demo)
  const loadWeatherData = useCallback(async () => {
    if (weatherSource === 'demo_heatwave') {
      setStations(DEMO_HEATWAVE_DATA);
      setStationsLoading(false);
      setStationsError(null);
      return;
    }
    if (weatherSource === 'demo_cool') {
      setStations(DEMO_COOL_DATA);
      setStationsLoading(false);
      setStationsError(null);
      return;
    }

    // Real-Time backend API fetch
    setStationsLoading(true);
    setStationsError(null);
    try {
      const res = await fetch(`${API_BASE}/api/weather/stations`);
      if (!res.ok) throw new Error('API failed to respond');
      const data = await res.json();
      setStations(data);
    } catch (err) {
      setStationsError('Could not fetch real-time stations from backend. Try switching weather source to Demo modes.');
      setStations([]);
    } finally {
      setStationsLoading(false);
    }
  }, [weatherSource]);

  useEffect(() => {
    loadWeatherData();
  }, [loadWeatherData]);

  // Clicked pos handler
  const handleMapClick = useCallback(async (latlng) => {
    setClickedPos(latlng);
    setWeather(null);
    setError(null);
    setLoading(true);
    try {
      const res = await fetch(
        `${API_BASE}/api/weather/by-coords?lat=${latlng.lat}&lon=${latlng.lng}`
      );
      if (!res.ok) throw new Error('Failed to fetch weather');
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError('Could not fetch weather for this location.');
    } finally {
      setLoading(false);
    }
  }, []);

  const tileUrl = activeLayer === 'dark'
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  // Find if Vadodara temperature has alerts
  const getVadodaraAlert = () => {
    if (!vadodaraWeather) return null;
    const t = vadodaraWeather.temperature;
    if (t > 45) return { text: "CRITICAL HEATWAVE (>45°C)!", color: "text-red-400" };
    if (t > 40) return { text: "High Heat Warning (>40°C)", color: "text-orange-400" };
    return null;
  };

  const vAlert = getVadodaraAlert();

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto h-[calc(100vh-80px)] flex flex-col space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black text-white tracking-wide">Windy LiveMap Dashboard</h1>
            <span className="bg-cyan-500/20 text-cyan-400 text-xs px-2 py-0.5 rounded-full border border-cyan-500/30 flex items-center gap-1 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
              Live Simulation
            </span>
          </div>
          <p className="text-gray-400 text-xs mt-0.5">
            Dynamic wind particles flow overlays and temperature threshold alerts modeled on Windy.com
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveLayer(activeLayer === 'dark' ? 'street' : 'dark')}
            className="glass-button flex items-center gap-2 text-xs py-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-cyan-400" />
            {activeLayer === 'dark' ? 'Street View' : 'Dark Mode'}
          </button>
          <button
            onClick={loadWeatherData}
            className="glass-button flex items-center gap-1 text-xs py-1.5 bg-cyan-500/10 border-cyan-500/25 hover:bg-cyan-500/20"
            title="Refresh weather data"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${stationsLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Vadodara quick-stats bar */}
      {vadodaraWeather && (
        <div className="glass-card p-2 px-4 flex flex-wrap items-center gap-4 text-xs border border-cyan-500/15">
          <div className="flex items-center gap-2 text-cyan-300 font-bold">
            <MapPin className="w-3.5 h-3.5" />
            Vadodara (Home)
          </div>
          <div className="flex items-center gap-1.5">
            <Thermometer className="w-3.5 h-3.5 text-orange-400" />
            <span className="font-extrabold text-orange-400">{vadodaraWeather.temperature}°C</span>
            <span className="text-gray-400">Feels {vadodaraWeather.feelsLike}°C</span>
          </div>
          <div className="flex items-center gap-1 text-sky-400">
            <Droplets className="w-3.5 h-3.5" />
            {vadodaraWeather.humidity}% Humidity
          </div>
          <div className="flex items-center gap-1 text-emerald-400">
            <Wind className="w-3.5 h-3.5" />
            {vadodaraWeather.windSpeed} km/h
          </div>
          {vAlert && (
            <div className={`flex items-center gap-1 font-bold animate-pulse ${vAlert.color}`}>
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{vAlert.text}</span>
            </div>
          )}
          <div className="ml-auto text-gray-300 flex items-center gap-1 font-medium bg-white/5 px-2 py-0.5 rounded border border-white/5">
            {conditionIcons[vadodaraWeather.condition]} {vadodaraWeather.condition}
          </div>
        </div>
      )}

      {/* Main Grid: Control Panel + Map */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4 overflow-hidden min-h-0">
        
        {/* Left Side: Windy.com Controls Panel */}
        <div className="lg:col-span-1 glass-card border border-white/5 p-4 flex flex-col space-y-4 overflow-y-auto bg-[#0f1524]/85">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5 pb-2 border-b border-white/10">
              <Settings className="w-4 h-4 text-cyan-400" />
              Map Control Panel
            </h3>
          </div>

          {/* Weather Source Toggle */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300">Weather Data Source</label>
            <div className="grid grid-cols-1 gap-1.5">
              <button
                onClick={() => setWeatherSource('realtime')}
                className={`text-left text-xs px-3 py-2 rounded-lg border font-medium transition-all ${
                  weatherSource === 'realtime'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 shadow-glow-primary'
                    : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10'
                }`}
              >
                🌐 Real-Time Open-Meteo
              </button>
              <button
                onClick={() => setWeatherSource('demo_heatwave')}
                className={`text-left text-xs px-3 py-2 rounded-lg border font-medium transition-all ${
                  weatherSource === 'demo_heatwave'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                    : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10'
                }`}
              >
                🔥 Demo: Extreme Summer Heatwave
              </button>
              <button
                onClick={() => setWeatherSource('demo_cool')}
                className={`text-left text-xs px-3 py-2 rounded-lg border font-medium transition-all ${
                  weatherSource === 'demo_cool'
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.25)]'
                    : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10'
                }`}
              >
                ❄️ Demo: Cool Breeze
              </button>
            </div>
            {stationsError && (
              <p className="text-[10px] text-orange-400 leading-tight mt-1 bg-orange-500/10 p-2 rounded border border-orange-500/15">
                {stationsError}
              </p>
            )}
          </div>

          {/* Indicator Mode Switch */}
          <div className="space-y-1.5 pt-2 border-t border-white/5">
            <label className="text-xs font-semibold text-gray-300">Station Display Mode</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setViewMode('temperature')}
                className={`text-xs py-1.5 rounded-lg border font-bold transition-all ${
                  viewMode === 'temperature'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                    : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10'
                }`}
              >
                🌡️ Temp Alert
              </button>
              <button
                onClick={() => setViewMode('wind')}
                className={`text-xs py-1.5 rounded-lg border font-bold transition-all ${
                  viewMode === 'wind'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30'
                    : 'bg-white/5 text-gray-400 border-white/5 hover:bg-white/10'
                }`}
              >
                💨 Wind Vector
              </button>
            </div>
          </div>

          {/* Wind Particle Settings */}
          <div className="space-y-3 pt-3 border-t border-white/5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-gray-300 flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-cyan-400" />
                Wind Particles Overlay
              </label>
              <input
                type="checkbox"
                checked={showWindOverlay}
                onChange={(e) => setShowWindOverlay(e.target.checked)}
                className="w-4 h-4 rounded text-cyan-400 accent-cyan-400"
              />
            </div>

            {showWindOverlay && (
              <div className="space-y-3 bg-white/5 p-3 rounded-xl border border-white/5">
                {/* Particle Count Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>Density ({particleCount})</span>
                    <span>2000 max</span>
                  </div>
                  <input
                    type="range"
                    min="150"
                    max="2000"
                    step="50"
                    value={particleCount}
                    onChange={(e) => setParticleCount(parseInt(e.target.value))}
                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>

                {/* Particle Speed Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>Flow Velocity (x{particleSpeed})</span>
                    <span>3.0 max</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="3.0"
                    step="0.1"
                    value={particleSpeed}
                    onChange={(e) => setParticleSpeed(parseFloat(e.target.value))}
                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>

                {/* Particle Trail Length */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-gray-400">
                    <span>Trail Fading ({Math.round(trailLength * 100)}%)</span>
                    <span>99% max</span>
                  </div>
                  <input
                    type="range"
                    min="0.80"
                    max="0.99"
                    step="0.01"
                    value={trailLength}
                    onChange={(e) => setTrailLength(parseFloat(e.target.value))}
                    className="w-full h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Details for Selected Station */}
          {selectedStation ? (
            <div className="pt-3 border-t border-white/5 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-bold text-cyan-400 tracking-wider uppercase">Station Stats</span>
                <button
                  onClick={() => setSelectedStation(null)}
                  className="text-gray-500 hover:text-white transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className={`p-3 rounded-xl border flex flex-col space-y-2 ${
                selectedStation.temperature > 45
                  ? 'bg-red-500/10 border-red-500/25 text-red-100'
                  : selectedStation.temperature > 40
                  ? 'bg-orange-500/10 border-orange-500/25 text-orange-100'
                  : selectedStation.temperature >= 30
                  ? 'bg-blue-500/10 border-blue-500/25 text-blue-100'
                  : 'bg-green-500/10 border-green-500/25 text-green-100'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-extrabold">{selectedStation.name}</h4>
                    <span className="text-[10px] text-gray-400">{selectedStation.lat.toFixed(2)}°N, {selectedStation.lon.toFixed(2)}°E</span>
                  </div>
                  <span className="text-xl font-black">{selectedStation.temperature}°C</span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-white/5">
                  <div>
                    <span className="text-[10px] text-gray-400 block">Humidity</span>
                    <span className="font-semibold text-sky-400">{selectedStation.humidity}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-400 block">Conditions</span>
                    <span className="font-semibold text-amber-300">
                      {conditionIcons[selectedStation.condition] || '☀️'} {selectedStation.condition}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-[10px] text-gray-400 block">Wind Flow Vector</span>
                    <span className="font-bold text-cyan-300 flex items-center gap-1">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="3"
                        stroke="currentColor"
                        className="w-3.5 h-3.5 transition-transform duration-300"
                        style={{ transform: `rotate(${selectedStation.windDirection}deg)` }}
                      >
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
                      </svg>
                      {selectedStation.windSpeed} km/h ({selectedStation.windDirection}°, {getWindDirectionCardinal(selectedStation.windDirection)})
                    </span>
                  </div>
                </div>

                {/* Heat Alerts */}
                {selectedStation.temperature > 45 ? (
                  <div className="bg-red-600/25 p-2 rounded-lg text-[10px] font-semibold text-red-300 border border-red-500/20 flex gap-1 items-start mt-1">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                    <span>🔥 CRITICAL HEATWAVE ALERT! Temp exceeds 45°C. Extreme health risk! Avoid sun.</span>
                  </div>
                ) : selectedStation.temperature > 40 ? (
                  <div className="bg-orange-600/25 p-2 rounded-lg text-[10px] font-semibold text-orange-300 border border-orange-500/20 flex gap-1 items-start mt-1">
                    <AlertTriangle className="w-4 h-4 shrink-0 text-orange-400" />
                    <span>⚠️ DANGER HEAT ALERT! Temp exceeds 40°C. High risk of dehydration. Drink plenty of water.</span>
                  </div>
                ) : null}
              </div>
            </div>
          ) : (
            <div className="pt-3 border-t border-white/5 flex flex-col justify-center items-center py-6 text-center text-gray-500 space-y-1">
              <Info className="w-5 h-5 text-gray-600 animate-pulse" />
              <p className="text-[10px] font-medium leading-normal">
                Click any station badge on the map to see local wind details, humidity, and critical warnings.
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Map Container */}
        <div className="lg:col-span-3 glass-card overflow-hidden relative border border-white/10 rounded-2xl h-full" style={{ cursor: 'crosshair' }}>
          
          {/* Legend Overlay */}
          <div className="absolute top-4 left-4 z-[1000] glass-card p-3 py-2 text-[10px] flex flex-col gap-1.5 border border-white/15 bg-forecast-dark/90 shadow-2xl">
            <h4 className="font-extrabold text-white text-[11px] mb-1">Temperature Thresholds</h4>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#dc2626] border border-white/20"></span>
                <span className="text-gray-300">Extreme Heat Alert (&gt;45°C)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#f97316] border border-white/20"></span>
                <span className="text-gray-300">Danger Heat Alert (&gt;40°C)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#2563eb] border border-white/20"></span>
                <span className="text-gray-300">Moderate Weather (30°C - 40°C)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 rounded bg-[#10b981] border border-white/20"></span>
                <span className="text-gray-300">Mild/Cool Weather (&lt;30°C)</span>
              </div>
            </div>
          </div>

          {/* Quick instructions indicator */}
          {!clickedPos && !selectedStation && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[1000] glass-card px-4 py-1.5 text-xs text-gray-300 border border-white/10 flex items-center gap-2 pointer-events-none bg-forecast-dark/85 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
              Tap station badges for details or click map anywhere for coordinate weather
            </div>
          )}

          {/* Leaflet Map */}
          <MapContainer
            center={[VADODARA.lat, VADODARA.lon]}
            zoom={8}
            style={{ height: '100%', width: '100%', background: '#0B0F19' }}
            className="z-0"
          >
            <TileLayer
              key={activeLayer}
              url={tileUrl}
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            />

            <MapClickHandler onMapClick={handleMapClick} />

            {/* Windy.com Canvas particles overlay */}
            {showWindOverlay && stations.length > 0 && (
              <WindyCanvasOverlay
                stations={stations}
                particleCount={particleCount}
                speedScale={particleSpeed}
                trailLength={trailLength}
              />
            )}

            {/* Stations Markers */}
            {stations.map((s, idx) => {
              const markerIcon = viewMode === 'temperature'
                ? createStationIcon(s.temperature)
                : createWindArrowIcon(s.windSpeed, s.windDirection);

              return (
                <Marker
                  key={`station-${idx}-${weatherSource}`}
                  position={[s.lat, s.lon]}
                  icon={markerIcon}
                  eventHandlers={{
                    click: () => {
                      setSelectedStation(s);
                    },
                  }}
                >
                  <Popup className="custom-popup" maxWidth={250}>
                    <div style={{ minWidth: 200, color: '#fff' }}>
                      <div style={{ fontWeight: 800, fontSize: 14, color: '#00E5FF', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: 4, marginBottom: 6 }}>
                        📍 {s.name}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: 26, fontWeight: 900, color: s.temperature > 40 ? '#f97316' : '#93c5fd' }}>
                          {s.temperature}°C
                        </span>
                        <span style={{ fontSize: 22 }}>
                          {conditionIcons[s.condition]}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, display: 'flex', flexDirection: 'column', gap: 3, color: '#cbd5e1' }}>
                        <div>💧 Humidity: <span style={{ fontWeight: 700, color: '#38bdf8' }}>{s.humidity}%</span></div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          💨 Wind: 
                          <span style={{ fontWeight: 700, color: '#34d399', display: 'flex', alignItems: 'center', gap: 1 }}>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke-width="3"
                              stroke="currentColor"
                              style={{ width: 12, height: 12, transform: `rotate(${s.windDirection}deg)` }}
                            >
                              <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 10.5 12 3m0 0 7.5 7.5M12 3v18" />
                            </svg>
                            {s.windSpeed} km/h ({getWindDirectionCardinal(s.windDirection)})
                          </span>
                        </div>
                        <div>⛅ Conditions: <span style={{ fontWeight: 700 }}>{s.condition}</span></div>
                      </div>
                      
                      {s.temperature > 45 && (
                        <div style={{ color: '#f87171', fontSize: 11, fontWeight: 700, borderTop: '1px dashed #ef4444', marginTop: 8, paddingTop: 4 }}>
                          🔥 EXTREME HEATWAVE WARNING
                        </div>
                      )}
                      {s.temperature > 40 && s.temperature <= 45 && (
                        <div style={{ color: '#fb923c', fontSize: 11, fontWeight: 700, borderTop: '1px dashed #f97316', marginTop: 8, paddingTop: 4 }}>
                          ⚠️ HIGH TEMPERATURE WARNING
                        </div>
                      )}
                    </div>
                  </Popup>
                </Marker>
              );
            })}

            {/* Clicked location marker */}
            {clickedPos && (
              <Marker position={clickedPos}>
                <Popup className="custom-popup" maxWidth={240}>
                  <div style={{ minWidth: 200, color: '#fff' }}>
                    {loading && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#00E5FF' }}>
                        <span style={{ animation: 'spin 1s linear infinite', display: 'inline-block' }}>⟳</span>
                        Fetching weather…
                      </div>
                    )}
                    {error && <div style={{ color: '#f87171', fontSize: 13 }}>{error}</div>}
                    {weather && !loading && (
                      <>
                        <div style={{ fontWeight: 700, marginBottom: 6, color: '#00E5FF', fontSize: 13 }}>
                          📍 Coords: {weather.lat}°, {weather.lon}°
                        </div>
                        <div style={{ fontSize: 28, fontWeight: 800, color: '#fb923c', lineHeight: 1 }}>
                          {weather.temperature}°C
                        </div>
                        <div style={{ color: '#9ca3af', fontSize: 12, marginTop: 2 }}>
                          Feels like {weather.feelsLike}°C
                        </div>
                        <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 3, fontSize: 12 }}>
                          <div style={{ color: '#93c5fd' }}>💧 Humidity: {weather.humidity}%</div>
                          <div style={{ color: '#6ee7b7', display: 'flex', alignItems: 'center', gap: 2 }}>
                            💨 Wind: {weather.windSpeed} km/h
                          </div>
                          <div style={{ color: '#fcd34d' }}>{conditionIcons[weather.condition]} {weather.condition}</div>
                        </div>
                      </>
                    )}
                  </div>
                </Popup>
              </Marker>
            )}
          </MapContainer>

          {/* Floating weather card for clicked coordinate location */}
          {(loading || weather || error) && (
            <div
              className="absolute top-4 right-4 z-[1000] glass-card border border-cyan-500/30 p-4 w-64 shadow-2xl"
              style={{ backdropFilter: 'blur(20px)', backgroundColor: 'rgba(15,23,42,0.92)' }}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-2 text-cyan-400 font-semibold text-sm">
                  <MapPin className="w-4 h-4" />
                  {loading ? 'Fetching…' : 'Coordinates Tapped'}
                </div>
                <button
                  onClick={() => { setClickedPos(null); setWeather(null); setError(null); }}
                  className="text-gray-500 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {loading && (
                <div className="flex items-center justify-center py-6">
                  <Loader2 className="w-8 h-8 text-cyan-400 animate-spin" />
                </div>
              )}

              {error && !loading && (
                <p className="text-red-400 text-sm">{error}</p>
              )}

              {weather && !loading && (
                <div className="space-y-3">
                  <div className="text-xs text-gray-400">
                    {weather.lat}°N, {weather.lon}°E
                  </div>
                  <div className="flex items-end gap-2">
                    <span className="text-5xl font-black text-orange-400">{weather.temperature}</span>
                    <span className="text-2xl text-orange-300 font-bold mb-1">°C</span>
                    <span className="text-3xl mb-1">{conditionIcons[weather.condition]}</span>
                  </div>
                  <div className="text-gray-400 text-xs">Feels like {weather.feelsLike}°C · {weather.condition}</div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                    <div className="flex items-center gap-1 text-sky-300 text-xs">
                      <Droplets className="w-3 h-3" />
                      {weather.humidity}% Humidity
                    </div>
                    <div className="flex items-center gap-1 text-green-300 text-xs">
                      <Wind className="w-3 h-3" />
                      {weather.windSpeed} km/h
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">🌐 {weather.timezone}</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes pulse-ring {
          0%   { transform: scale(0.85); opacity: 0.85; }
          100% { transform: scale(2.0); opacity: 0; }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        .leaflet-popup-content-wrapper {
          background: rgba(15,23,42,0.95) !important;
          border: 1px solid rgba(0, 229, 255, 0.25) !important;
          border-radius: 12px !important;
          backdrop-filter: blur(16px) !important;
          box-shadow: 0 12px 32px rgba(0,0,0,0.6) !important;
          color: white !important;
        }
        .leaflet-popup-tip {
          background: rgba(15,23,42,0.95) !important;
        }
        .leaflet-popup-content {
          margin: 12px 14px !important;
        }
        .leaflet-container {
          cursor: crosshair !important;
        }
      `}</style>
    </div>
  );
};

export default MapPage;
