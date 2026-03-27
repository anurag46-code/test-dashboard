# Agent Dashboard

A real-time monitoring dashboard for AI agents built with React, Tailwind CSS, and Vite.

## Features

- 🎨 **Dark Theme UI** - Modern dark interface with gradient accents
- ⚡ **Real-time Updates** - Live system metrics and performance monitoring
- 📊 **Performance Charts** - CPU, Memory, Disk usage visualization
- 🤖 **Agent Management** - Active agent status and controls
- 📱 **Responsive Design** - Works on desktop and mobile devices

## Tech Stack

- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Vite** - Build tool and dev server
- **Framer Motion** - Animations (ready to integrate)

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx      # Main dashboard layout
│   ├── Header.jsx         # Navigation header
│   ├── StatsGrid.jsx      # System metrics cards
│   ├── PerformanceChart.jsx # Real-time charts
│   └── AgentList.jsx      # Agent management
├── App.jsx                # Root component
├── main.jsx               # Entry point
└── index.css              # Global styles
```

## Real-time Features

- **System Metrics**: CPU, Memory, Disk, Network usage
- **Agent Status**: Active/idle/error status monitoring
- **Performance Tracking**: Historical data visualization
- **Live Updates**: Data refreshes every 2-3 seconds

## Customization

### Colors
The dashboard uses a dark theme with customizable gradient colors:
- Blue: CPU usage
- Green: Memory usage  
- Orange: Disk usage
- Purple: Network usage
- Red: Error states

### Adding New Metrics
1. Update `systemStatus` state in `App.jsx`
2. Add new stat card in `StatsGrid.jsx`
3. Extend `PerformanceChart.jsx` for visualization

## Deployment

The dashboard is production-ready. Use `npm run build` to create optimized files in the `dist/` folder.

## License

MIT License