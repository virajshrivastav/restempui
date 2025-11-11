# Restaurant Detail Temporary UI (restempui)

A standalone demo of the Restaurant Detail & Action Dashboard for stakeholder review.

## Features

- **Restaurant Identity**: Name, ID, location, cuisine
- **Key Metrics**: Active Drives, ZVD.PD, ADS Budget display
- **NCN Drive Module**: Priorities, status, suggested offers, pitch slots
- **N2R Drive Module**: Current status, funnel stats, suggested edits
- **Menu Items Management**: Active/inactive items, items to add
- **Promotional Planning**: BOGO/Flash sale tracking
- **Comments & Notes**: KAM workflow notes section

## Quick Start

\\\ash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
\\\

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)
- shadcn/ui components

## Design System

Follows Zomato Dashboard design system:
- Primary Color: Zomato Red (hsl(355, 72%, 52%))
- Success: Green (hsl(146, 50%, 36%))
- Warning: Yellow (hsl(45, 100%, 51%))
- Danger: Red (hsl(354, 70%, 54%))

## Project Structure

\\\
restempui/
 src/
    components/
       temp/
          ui/              # Reusable UI components
          restaurant/      # Restaurant-specific components
       ui/                  # shadcn/ui components
    lib/
       mockData/            # Mock data for demo
       utils.ts             # Utility functions
    pages/
       RestaurantDetailTemp.tsx
    types/
       restaurantTemp.ts    # TypeScript interfaces
    App.tsx
    main.tsx
    index.css
 index.html
 package.json
 README.md
\\\

## License

MIT
