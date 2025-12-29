# Sunrise Explorer 🌅

An interactive 3D globe application for discovering sunrise times worldwide. Experience the magic of sunrises around the world with beautiful Earth visualization, accurate sun calculations, and scenic spot recommendations.

![Sunrise Explorer](https://raw.githubusercontent.com/violet-hub/sunrise-timings/main/screenshot.png)

## ✨ Features

- 🌍 **Interactive 3D Globe** - Beautiful Earth visualization using Globe.gl with NASA Blue Marble textures
- ☀️ **Accurate Sunrise/Sunset Times** - Precise calculations using the SunCalc library
- 🔍 **Location Search** - Search any city in the world with autocomplete
- 🎯 **Scenic Spot Recommendations** - Find the best nearby locations to watch the sunrise (within 30-min drive)
- 🌙 **Moon Phase Display** - Current moon phase information
- ⏱️ **Live Countdown** - Real-time countdown to next sunrise
- 📊 **Sun Timeline** - Visual representation of sun phases throughout the day
- 🎲 **Surprise Me!** - Random destination picker with fun facts
- 💾 **Save Locations** - Keep track of your favorite sunrise spots
- 📤 **Share Functionality** - Share sunrise times with friends
- 💬 **Inspirational Quotes** - Rotating motivational quotes about sunrises
- 🗺️ **Journey Tracking** - Track how many locations and continents you've explored

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **3D Globe**: Globe.gl (Three.js based)
- **Sun Calculations**: SunCalc
- **Styling**: Tailwind CSS v4
- **Geocoding**: OpenStreetMap Nominatim API (free, no API key required)
- **Routing**: OSRM for drive time calculations
- **UI Components**: React Select

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/violet-hub/sunrise-timings.git
   cd sunrise-timings
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
sunrise-explorer/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Controls/    # Location input controls
│   │   ├── Globe/       # 3D Globe component
│   │   ├── InfoPanel/   # Sunrise info display
│   │   └── Inspiration/ # Quotes and surprise feature
│   ├── hooks/           # Custom React hooks
│   ├── services/        # API services
│   ├── styles/          # CSS and Tailwind config
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main application
│   └── main.tsx         # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎨 Features in Detail

### 3D Globe
- Auto-rotating Earth with realistic textures
- Atmospheric glow effect
- Click-to-select locations
- Smooth camera animations
- Sun marker on selected location

### Sun Calculations
- Sunrise and sunset times
- Dawn and dusk (civil twilight)
- Golden hour timing
- Solar noon
- Day length calculation
- Polar day/night handling

### Scenic Spots
- Finds nearby viewpoints, peaks, beaches, cliffs, parks
- Calculates drive time using real routing data
- Shows only spots within 30-minute drive
- Displays distance and descriptions

## 🌐 APIs Used

All APIs used are **free and require no API keys**:

- **OpenStreetMap Nominatim** - Geocoding (1 request/second rate limit)
- **Overpass API** - Finding scenic locations
- **OSRM** - Route/drive time calculations
- **unpkg CDN** - Globe textures

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Globe.gl](https://globe.gl/) - Amazing 3D globe library
- [SunCalc](https://github.com/mourner/suncalc) - Sun position calculations
- [OpenStreetMap](https://www.openstreetmap.org/) - Map data and geocoding
- NASA - Blue Marble Earth textures

---

Made with ☀️ and ❤️
