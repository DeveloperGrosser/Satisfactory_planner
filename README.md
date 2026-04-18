# Satisfactory Production Planner

A web-based production planner for the game **Satisfactory** (1.0). Plan your factory production chains by calculating required buildings, raw resources, and power consumption.

## Features

- **Item Selection** — Search and select from all producible items in Satisfactory
- **Production Rate** — Specify desired output rate (items/min) for each target item
- **Alternate Recipes** — Choose between default and alternate recipes for intermediate products
- **Full Chain Calculation** — Recursively resolves the entire production chain down to raw resources
- **Building Summary** — Shows how many of each building type you need
- **Raw Resources** — Calculates total raw resource requirements
- **Power Consumption** — Calculates power draw with proper overclock scaling (power ∝ clock^1.322)
- **Clock Speed Control** — Adjust global clock speed from 25% to 250%
- **Byproduct Tracking** — Shows excess byproducts from recipes with multiple outputs
- **Responsive Design** — Works on desktop and mobile
- **Dark Satisfactory Theme** — Orange-accented dark theme inspired by the game's UI

## Tech Stack

- **React 19** with Vite
- No external UI libraries — vanilla CSS with CSS custom properties
- Single-page application, runs entirely in the browser

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Game Data

The planner includes recipe data for Satisfactory 1.0, covering:
- Smelter, Foundry, Constructor, Assembler, Manufacturer recipes
- Refinery, Packager, Blender recipes
- Particle Accelerator, Quantum Encoder, Converter recipes
- Default and alternate recipes
- Space Elevator project parts

## How to Use

1. **Search for an item** using the search box or browse by category
2. **Click to add** the item as a production target
3. **Set the desired rate** (items per minute) using the +/- buttons or type directly
4. **Choose recipes** — if alternate recipes are available for intermediates, select them in the Recipe Selection panel
5. **Adjust clock speed** if you plan to overclock/underclock buildings
6. **Click "Calculate Production"** to see the full results

## Disclaimer

This is a fan-made tool. Game data is based on Satisfactory 1.0. Not affiliated with Coffee Stain Studios.
